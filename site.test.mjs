import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import { localEnv } from './preview.mjs';
import { readFileSync,readdirSync,existsSync } from 'node:fs';

const env = localEnv(':memory:', crypto.randomUUID());
const url = 'https://example.org';
function call(path, method='GET', data, key, origin=url) {
  return worker.fetch(new Request(url+path, {
    method, headers: {'Content-Type':'application/json',Authorization:'Bearer '+key,origin},
    body:JSON.stringify(data)
  }), env, {waitUntil(){}});
}
const sample = {name:'Local Test',email:'demo@example.org',pkg:'Silver',id:crypto.randomUUID()};
const send = data => call('/api/enquiries','POST',data);
test('validation and cross-origin checks', async()=>{
  assert.equal((await call('/api/enquiries')).status,200);
  for (const partial of [{email:'invalid'},{name:' '},{msg:'x'.repeat(3001)},{website:'spam'},{id:5}]) {
    assert.equal((await send({...sample,...partial})).status,400);
  }
  assert.equal((await call('/api/enquiries','POST',sample,null,'https://other.org')).status,403);
});
test('receipt, retry, restricted inbox and tracking',async()=>{
  assert.equal((await send(sample)).status,201);
  assert.deepEqual(await (await send(sample)).json(),{id:sample.id});
  assert.equal((await call('/api/inbox')).status,401);
  const inbox = async () => (await call('/api/inbox','GET',undefined,env.INBOX_TOKEN)).json();
  const data = await inbox();
  assert.equal(data.items.length,1);
  assert.equal(data.items[0].pkg,'Silver');
  const change = {id:sample.id,status:'Closed'};
  assert.equal((await call('/api/inbox','PATCH',change)).status,401);
  assert.equal((await call('/api/inbox','PATCH',change,env.INBOX_TOKEN)).status,200);
  assert.equal((await inbox()).items[0].status,'Closed');
  for(let i=0;i<4;i++) assert.equal((await send({...sample,id:crypto.randomUUID()})).status,201);
  assert.equal((await send({...sample,id:crypto.randomUUID()})).status,429);
});
test('public build excludes payment details and has working local links',async()=>{
  assert.equal(existsSync('out/assets/documents'),false);
  assert.equal(existsSync('out/private'),false);
  for(const f of readdirSync('out', {recursive:true}).map(file => file.replaceAll('\\','/')).filter(f=>f.endsWith('.html') && !['404.html','500.html','_not-found.html','_global-error.html'].includes(f))){
    const html=readFileSync('out/'+f,'utf8');
    assert.doesNotMatch(html,/href="#"|KRA PIN|Account Number/);
    assert.equal(html.match(/<h1\b/g)?.length,1,f);
    for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if(link.includes(':')) continue;
      const target=new URL(link,url+'/'+f);
      const name='out'+(target.pathname==='/' ? '/index.html' : target.pathname.includes('.') ? target.pathname : target.pathname+'.html');
      assert.ok(existsSync(name),f+' -> '+link);
      if(target.hash)assert.ok(readFileSync(name,'utf8').includes('id="'+target.hash.slice(1)+'"'),link);
    }
  }
  await call('/packages.html');
  const stats=await (await call('/api/inbox','GET',undefined,env.INBOX_TOKEN)).json();
  assert.equal(stats.stats[0].page,'/packages.html');
});

test('disables direct submission without private inbox access',async()=>{
  const unconfigured = localEnv();
  const result = await worker.fetch(new Request(url+'/api/enquiries'),unconfigured,{});
  assert.equal(result.status,503);
});

test('dashboard permissions, version conflicts and publication visibility', async()=>{
  const secret=env.INBOX_TOKEN;
  assert.equal((await call('/api/content')).status,401);
  const {data,version}=await (await call('/api/content','GET',undefined,secret)).json();
  const save = body => call('/api/content','PUT',body,secret);
  data.people[0].name = 'New <Member>';
  data.tiers[0].price = 'KSh 123,456';
  data.reports[0].title = 'Private draft';
  data.reports[0].published=false;
  data.pages.index.fields[1].value='Heading in preview';
  data.settings.email='changes@example.org';
  const saved = await save({data,version});
  assert.equal(saved.status,200);
  assert.equal((await save({data,version})).status,409);
  assert.match(await (await call('/team.html')).text(),/New &lt;Member&gt;/);
  assert.match(await (await call('/packages.html')).text(),/KSh 123,456/);
  assert.doesNotMatch(await (await call('/insights.html')).text(),/Private draft/);
  assert.match(await (await call('/')).text(),/Heading in preview/);
  assert.match(await (await call('/contact.html')).text(),/changes@example.org/);
  data.reports[0].url='javascript:alert(1)';
  assert.equal((await save({data,version:1})).status,400);
});
test('media stays private until published and can be withdrawn',async()=>{
  const secret=env.INBOX_TOKEN;
  const bytes='%PDF-1.5\n%%EOF';
  const upload = await worker.fetch(new Request(url+'/api/media',{method:'POST',headers:{Authorization:'Bearer '+secret,'Content-Type':'application/pdf'},body:bytes}),env,{});
  assert.equal(upload.status,201);
  const {path}=await upload.json();
  assert.equal((await call(path)).status,404);
  const doc=await (await call('/api/content','GET',undefined,secret)).json();
  doc.data.reports[0].url=path;
  doc.data.reports[0].published=true;
  const save=()=>call('/api/content','PUT',doc,secret);
  const saved=await save();
  assert.equal(saved.status,200);
  doc.version=(await saved.json()).version;
  assert.equal(await (await call(path)).text(),bytes);
  doc.data.reports.shift();
  assert.equal((await save()).status,200);
  assert.equal((await call(path)).status,404);
});

test('media downloads preserve bytes returned as a D1 BLOB array', async () => {
  const bytes = [255, 216, 255, 0, 128, 42];
  const mediaEnv = {
    INBOX_TOKEN: env.INBOX_TOKEN,
    DB: {prepare: () => ({bind: () => ({first: async () => ({type: 'image/jpeg', bytes})})})},
  };
  const request = new Request(`${url}/api/media/${crypto.randomUUID()}`, {
    headers: {Authorization: `Bearer ${env.INBOX_TOKEN}`},
  });
  const response = await worker.fetch(request, mediaEnv, {});
  assert.equal(response.status, 200);
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), Uint8Array.from(bytes));
});


test('redirects old pages and keeps their saved text editable', async()=>{
  const {legacySections, publicPages} = await import('./site-routes.mjs');
  const content = await import('./content.json', {with:{type:'json'}});
  const defaults = content.default;
  const demo = localEnv(':memory:', crypto.randomUUID());
  const older = structuredClone(defaults);
  for (const parent of ['about','services']) {
    let start = 0;
    const sections = older.pages[parent].sections;
    const fields = older.pages[parent].fields;
    for (const {key,count} of sections) {
      older.pages[key] = {
        title: key,
        description: key,
        fields: fields.slice(start,start+count)
      };
      start += count;
    }
  }
  older.pages.mission.fields[2].value = 'A saved change to our mission';
  await demo.DB.prepare('INSERT INTO site_content (id,version,document) VALUES (1,1,?)')
    .bind(JSON.stringify(older)).run();
  const ctx = {waitUntil(){}};
  for (const [old,[parent,anchor]] of Object.entries(legacySections)) {
    const page = parent + '/' + old;
    const redirect = await worker.fetch(new Request(url+'/'+old+'.html?ref=bookmark'),demo,ctx);
    assert.equal(redirect.status,301,old);
    assert.equal(redirect.headers.get('location'),url+'/'+page+'.html?ref=bookmark#'+anchor);
    assert.match(readFileSync('out/'+old+'.html','utf8'),new RegExp(page+'\\.html#'+anchor));
    const destination = await worker.fetch(new Request(redirect.headers.get('location')),demo,ctx);
    const html = await destination.text();
    assert.ok(html.includes('id="'+anchor+'"'), anchor);
    assert.doesNotMatch(html,/href="(?:company-overview|mission|research-intelligence|our-divisions)\.html/);
    if (old === 'mission') assert.match(html,/A saved change to our mission/);
  }
  const response = await worker.fetch(new Request(url+'/api/content',{
    headers:{Authorization:'Bearer '+demo.INBOX_TOKEN}
  }),demo,ctx);
  const document = await response.json();
  assert.deepEqual(Object.keys(document.data.pages).sort(),[...publicPages].sort());
  const edit = await worker.fetch(new Request(url+'/api/content',{
    method:'PUT',headers:{Authorization:'Bearer '+demo.INBOX_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify(document)
  }),demo,ctx);
  assert.equal(edit.status,200);
  const homepage = await worker.fetch(new Request(url+'/'),demo,ctx);
  assert.match(await homepage.text(), /id="home-mission-heading">A saved change to our mission/);
  assert.match(readFileSync('out/index.html','utf8'), /id="home-mission-heading">Our Mission/);
  const sitemap = readFileSync('out/sitemap.xml','utf8');
  const {subpages}=await import('./site-routes.mjs');
  assert.equal(sitemap.match(/<loc>/g).length,publicPages.length + subpages.length);
});

test('Next routes and historical URLs resolve to the same pages with working styles', async () => {
  const {publicPages} = await import('./site-routes.mjs');
  const local = localEnv(':memory:', crypto.randomUUID());
  const read = path => worker.fetch(new Request(url + path), local, {waitUntil(){}});
  const {subpages} = await import('./site-routes.mjs');
  for (const page of [...publicPages,...subpages.map(({parent, slug})=>parent+'/'+slug)]) {
    const clean = page === 'index' ? '/' : '/' + page;
    const response = await read(clean);
    assert.equal(response.status, 200, clean);
    const html = await response.text();
    assert.equal(await (await read('/' + page + '.html')).text(), html);
    assert.ok(html.includes('/_next/static/'), page);
    assert.ok(html.includes('href="https://www.stafidaanalytica.com' + clean + '"'), page);
  }
  const data = JSON.parse(readFileSync('content.json','utf8'));
  data.pages.index.title = 'Test & preview';
  await local.DB.prepare('INSERT INTO site_content (id,version,document) VALUES(1,1,?)')
    .bind(JSON.stringify(data)).run();
  const edited = await (await read('/')).text();
  assert.match(edited, /<title>Test &amp; preview<\/title>/);
  assert.match(edited, /href="\/_next\/static\/[^"]+\.css"/);
  assert.doesNotMatch(edited, /self\.__next_f/);
  const report = data.reports.find(item => item.published);
  if (report) {
    const contact = await (await read('/contact?report='+report.id)).text();
    assert.match(contact, /id="requested-report">[^<]+<\/span>/);
  }
});
 
test('each section links to the overview and all sibling topics with one current page', async () => {
  const {subpages} = await import('./site-routes.mjs');
  for (const parent of ['about', 'services']) {
    const paths = ['/' + parent, ...subpages.filter(item => item.parent === parent)
      .map(item => '/' + parent + '/' + item.slug)];
    for (const path of paths) {
      const html = readFileSync('out' + path + '.html', 'utf8');
      const nav = html.match(/<nav class="section-nav"[^>]*>(.*?)<\/nav>/s)?.[1];
      assert.ok(nav, path);
      const links = [...nav.matchAll(/<a href="([^"]+)"([^>]*)>/g)];
      assert.deepEqual(links.map(link => link[1]), paths);
      assert.deepEqual(links.filter(link => link[2].includes('aria-current="page"'))
        .map(link => link[1]), [path]);
    }
  }
  assert.doesNotMatch(readFileSync('out/index.html', 'utf8'), /class="section-nav"/);
});

test('directories link to individual topics and keep the long sections off the overview', async () => {
  const {subpages} = await import('./site-routes.mjs');
  for (const parent of ['services','about']) {
    const overview = readFileSync('out/'+parent+'.html','utf8');
    const topics = subpages.filter(item => item.parent === parent);
    for (const {slug,anchor} of topics) {
      assert.ok(overview.includes('href="/'+parent+'/'+slug+'"'),slug);
      assert.ok(!overview.includes('id="'+anchor+'"'),anchor);
      const html = readFileSync('out/'+parent+'/'+slug+'.html','utf8');
      assert.ok(html.includes('id="'+anchor+'"'),anchor);
      for(const other of topics.filter(item=>item.slug!==slug)) {
        assert.ok(!html.includes('id="'+other.anchor+'"'),other.anchor);
      }
    }
  }
  const services=readFileSync('out/services.html','utf8');
  assert.equal(services.match(/class="stat-item"/g).length,4);
  assert.ok(services.includes('30%'));
});
