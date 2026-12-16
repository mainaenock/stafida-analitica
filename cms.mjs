import defaults from './content.json' with {type:'json'};
import {documentFor} from './.worker/page.mjs';
import {renderToReadableStream} from 'react-dom/server.edge';
import {restoreContentDefaults, consolidateSavedPages} from './content-compat.mjs';

const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
const fail=(status,message)=>json({message},status);
const collections=['people','tiers','regions','discounts','extras','reports'];
const text=(value,max=5000)=>typeof value==='string' && value.length<=max;
const isFile=value=>/^\/api\/media\/[a-f0-9-]{36}$/.test(value);

function valid(data) {
  const settings=data?.settings;
  if(!settings || !data.pages) return false;
  for(const key of Object.keys(defaults.settings)) if(!text(settings[key],240)||!settings[key].trim())return false;
  if(!["facebook","twitter","linkedin","instagram","youtube","tiktok"].every(k=>/^https:\/\/[^\s<>"]+$/.test(settings[k])))return false;
  if(![settings.email,settings.projects].every(v=>/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v)) ||
    ![settings.phone,settings.alternate].every(v=>/^\+?[0-9 ]{7,25}$/.test(v)) ||
    !/^\d{8,15}$/.test(settings.whatsapp))return false;
  for(const [key,original] of Object.entries(defaults.pages)){
    const page=data.pages[key];
    if(!text(page?.title,250)||!text(page?.description,600)||!Array.isArray(page.fields) ||
      page.fields.length!==original.fields.length || !page.fields.every(f=>text(f?.value)))return false;
  }
  const ids=new Set();
  for(const key of collections) {
    if(!Array.isArray(data[key]) || data[key].length>400)return false;
    for(const item of data[key]){
      if(!text(item?.id,64)||!/^[a-z0-9-]+$/.test(item.id)||ids.has(item.id))return false;
      ids.add(item.id);
      for(const [field,sample] of Object.entries(defaults[key][0])){
        const value=item[field];
        if(typeof sample==='boolean'?typeof value!=='boolean':!text(value,field==='body'?80000:5000))return false;
      }
      if(!(item.name||item.title)?.trim())return false;
      if(item.image&&!isFile(item.image)&&!/^assets\/team\/[a-z-]+\.(svg|jpg)$/.test(item.image))return false;
      if(key==='people'&&!['Leadership','Consultants'].includes(item.group))return false;
      if(key==='reports'&&(!/^\d{4}-\d\d-\d\d$/.test(item.date)||
        (item.url&&!isFile(item.url)&&!/^https:\/\/[^\s<>"]+$/.test(item.url))))return false;
      if(key==='regions'&&!item.rates.split('\n').filter(Boolean).every(row=>row.split('|').length===2))return false;
    }
  }
  return true;
}

async function current(db){
  const row=await db.prepare('SELECT version, document, updated FROM site_content WHERE id=1').first();
  return row?{version:row.version,updated:row.updated,data:consolidateSavedPages(restoreContentDefaults(JSON.parse(row.document)))}:{version:0,updated:null,data:defaults};
}

async function bytes(request,limit){
  if(!request.body || Number(request.headers.get('Content-Length'))>limit)return null;
  const parts=[];
  let size=0;
  for await(const part of request.body){
    size+=part.byteLength;
    if(size>limit)return null;
    parts.push(part);
  }
  return new Blob(parts).arrayBuffer();
}

export async function manage(request,env,authorized){
  const path=new URL(request.url).pathname;
  if(isFile(path)&&request.method==='GET'){
    if(!authorized){
      const {data}=await current(env.DB);
      if(![...data.people,...data.reports].some(i=>i.published&&(i.image===path||i.url===path)))return fail(404,'Not found');
    }
    const file=await env.DB.prepare('SELECT type, bytes FROM site_files WHERE id=?').bind(path.slice(11)).first();
    if(!file)return fail(404,'Not found');
    const body = Array.isArray(file.bytes) ? Uint8Array.from(file.bytes) : file.bytes;
    return new Response(body,{headers:{'Content-Type':file.type,'X-Content-Type-Options':'nosniff',
      'Cache-Control':'private, no-store','Content-Security-Policy':"default-src 'none'; sandbox",
      ...(file.type==='application/pdf'?{'Content-Disposition':'attachment; filename="Stafida-report.pdf"'}:{})}});
  }
  if(!authorized)return fail(401,'Please sign in again.');
  if(path==='/api/media'&&request.method==='POST'){
    const file=await bytes(request,1500000);
    if(!file)return fail(413,'Please choose a file under 1.5 MB.');
    const signature=Array.from(new Uint8Array(file,0,Math.min(file.byteLength,12)),b=>b.toString(16).padStart(2,'0')).join('');
    const type=signature.startsWith('ffd8ff')?'image/jpeg':signature.startsWith('89504e470d0a1a0a')?'image/png':
        signature.startsWith('255044462d')?'application/pdf':/^52494646.{8}57454250/.test(signature)?'image/webp':null;
    if(!type||type!==request.headers.get('content-type'))return fail(400,'Choose a PNG, JPG, WebP or PDF file.');
    const id=crypto.randomUUID();
    await env.DB.prepare('INSERT INTO site_files VALUES (?, ?, ?)').bind(id,type,file).run();
    return json({path:'/api/media/'+id},201);
  }
  if(path!=='/api/content')return fail(404,'Not found');
  if(request.method==='GET')return json(await current(env.DB));
  if(request.method!=='PUT')return fail(405,'Method unavailable');
  const payload=await bytes(request,1500000);
  if(!payload)return fail(413,'The content limit is 1.5 MB. Use PDFs for long reports.');
  let input;
  try {input=JSON.parse(new TextDecoder().decode(payload));}catch{return fail(400,'Invalid data');}
  if(!Number.isSafeInteger(input?.version)||!valid(input.data))return fail(400,'Check required values, dates, links and regional rates.');
  const document=JSON.stringify(input.data);
  const saved=await env.DB.prepare(`INSERT INTO site_content (id,version,document) VALUES(1,1,?)
    ON CONFLICT(id) DO UPDATE SET version=version+1,document=excluded.document,updated=CURRENT_TIMESTAMP
    WHERE version=? RETURNING version,updated`).bind(document,input.version).first();
  return saved?json(saved):fail(409,'Someone else saved changes. Reload before editing again.');
}

export async function publicPage(request,response,env,key,section) {
  if(!Object.hasOwn(defaults.pages,key)||!response.ok||request.method!=='GET')return response;
  const params = new URL(request.url).searchParams;
  let saved;
  try { if (env.DB) saved = await current(env.DB); }
  catch { console.error('CMS unavailable. Serving default content.'); }
  const headers = {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  if (!saved?.version && !(key === 'contact' && params.has('report'))) {
    return new Response(response.body, {headers});
  }
  const html = await response.text();
  const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)]
    .map(([tag]) => tag.match(/href="([^"]+)"/)?.[1]).filter(Boolean);
  const page = documentFor(key, saved?.data ?? defaults, params, styles, section);
  return new Response(await renderToReadableStream(page), {headers});
}

