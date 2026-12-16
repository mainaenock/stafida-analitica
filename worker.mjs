import {manage, publicPage} from './cms.mjs';
import {oldPageDestination, publicPages, subpages} from './site-routes.mjs';
const limits = {name:100, email:254, org:150, phone:40, service:100, pkg:100, msg:3000};
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const json = (data, status = 200) => Response.json(data, {
  status, headers: {'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'}
});
const error = status => json({ok:false}, status);

async function readBody(request) {
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return;
  if (!request.body || Number(request.headers.get('content-length')) > 20000) return;
  let raw = '';
  const decoder = new TextDecoder();
  let size = 0;
  for await (const part of request.body) {
    size += part.byteLength;
    if (size > 20000) return;
    raw += decoder.decode(part, {stream:true});
  }
  try { return JSON.parse(raw + decoder.decode()); } catch { return; }
}

async function submit(request, env) {
  const data = await readBody(request);
  if (!data || data.website || typeof data.id !== 'string' || !uuid.test(data.id)) return error(400);
  for (const [key, max] of Object.entries(limits)) {
    data[key] ??= '';
    if (typeof data[key] !== 'string' || data[key].length > max) return error(400);
    data[key] = data[key].trim();
    if (key !== 'msg' && /[\r\n]/.test(data[key])) return error(400);
  }
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return error(400);

  // One atomic write handles double clicks, retries and bursts from the same email.
  const {id, name, email, org, phone, service, pkg, msg} = data;
  const inserted = await env.DB.prepare(`
    INSERT OR IGNORE INTO enquiries(id,name,email,org,phone,service,pkg,msg)
    SELECT ?,?,?,?,?,?,?,? WHERE (
      SELECT COUNT(*) FROM enquiries WHERE email=? AND received >= datetime('now','-10 minutes')
    ) < 5 RETURNING id
  `).bind(id,name,email,org,phone,service,pkg,msg,email).first();
  if (!inserted) {
    const previous = await env.DB.prepare('SELECT id FROM enquiries WHERE id=? AND email=?')
      .bind(id,email).first();
    return previous ? json({id}) : error(429);
  }
  return json({id}, 201);
}

async function inbox(request, env) {
  if (!env.INBOX_TOKEN || env.INBOX_TOKEN.length < 32 ||
      request.headers.get('Authorization') !== 'Bearer ' + env.INBOX_TOKEN) return error(401);
  if (request.method === 'PATCH') {
    const data = await readBody(request);
    if (!data || !uuid.test(data.id) || !['New','In progress','Closed'].includes(data.status)) return error(400);
    const updated = await env.DB.prepare('UPDATE enquiries SET status=? WHERE id=? RETURNING id')
      .bind(data.status,data.id).first();
    return updated ? json(updated) : error(404);
  }
  if (request.method !== 'GET') return error(405);
  const offset = Number(new URL(request.url).searchParams.get('offset'));
  if (!Number.isSafeInteger(offset) || offset < 0) return error(400);
  const items = await env.DB.prepare('SELECT * FROM enquiries ORDER BY received DESC, id DESC LIMIT 51 OFFSET ?')
    .bind(offset).all();
  const stats = await env.DB.prepare(`SELECT page, SUM(views) AS views FROM page_views
    WHERE day >= date('now','-29 days') GROUP BY page ORDER BY views DESC`).all();
  return json({items:items.results.slice(0,50), more:items.results.length > 50, stats:stats.results});
}

export default {
  async fetch(request, env, ctx) {
    const {pathname, origin} = new URL(request.url);
    if (!pathname.startsWith('/api/')) {
      const destination = oldPageDestination(pathname);
      if (destination && (request.method === 'GET' || request.method === 'HEAD')) {
        const location = new URL('/' + destination.page + '.html', request.url);
        location.search = new URL(request.url).search;
        location.hash = destination.anchor;
        return Response.redirect(location, 301);
      }
      const key = pathname === '/' ? 'index' : pathname.slice(1).replace(/\.html$|\/$/,'');
      const subpage = subpages.find(item => key === item.parent + '/' + item.slug);
      if (!subpage && !publicPages.includes(key)) return env.ASSETS.fetch(request);
      const asset = new URL(request.url);
      asset.pathname = '/' + key + '.html';
      const response = await env.ASSETS.fetch(new Request(asset, request));
      if (env.DB && request.method === 'GET' && response.ok) {
        ctx.waitUntil(env.DB.prepare(`INSERT INTO page_views VALUES(date('now'),?,1)
          ON CONFLICT(day,page) DO UPDATE SET views=views+1`).bind(asset.pathname).run()
          .catch(() => console.warn('Could not record page view')));
      }
      return publicPage(request, response, env, subpage?.parent ?? key, subpage?.slug);
    }
    if (request.headers.has('origin') && request.headers.get('origin') !== origin) return error(403);
    try {
      if (pathname === '/api/content' || pathname.startsWith('/api/media')) {
        const authorized = env.INBOX_TOKEN?.length >= 32 && request.headers.get('Authorization') === 'Bearer ' + env.INBOX_TOKEN;
        return await manage(request, env, authorized);
      }
      if (pathname === '/api/inbox') return await inbox(request, env);
      if (pathname !== '/api/enquiries') return error(404);
      if (!env.DB || !env.INBOX_TOKEN || env.INBOX_TOKEN.length < 32) return error(503);
      if (request.method === 'GET') {
        await env.DB.prepare('SELECT id FROM enquiries LIMIT 1').first();
        return json({accepting:true});
      }
      if (request.method !== 'POST') return error(405);
      return await submit(request, env);
    } catch {
      console.error('Enquiry database unavailable');
      return error(503);
    }
  }
};
