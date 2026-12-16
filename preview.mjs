// Loopback-only preview and test adapter. Production uses the Worker and D1.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import worker from './worker.mjs';

export function localEnv(file = ':memory:', token = '') {
  const db = new DatabaseSync(file);
  db.exec(readFileSync('migrations/0001_enquiries.sql','utf8'));
  db.exec(readFileSync('migrations/0002_content.sql','utf8'));
  return {
    INBOX_TOKEN: token,
    DB: {
      prepare(sql) {
        const statement = db.prepare(sql);
        return {
          bind(...args) { args = args.map(value=>value instanceof ArrayBuffer ? new Uint8Array(value) : value); return {
            first: () => statement.get(...args),
            all: () => ({results:statement.all(...args)}),
            run: async () => statement.run(...args)
          }; },
          all: () => ({results:statement.all()}), first: () => statement.get()
        };
      }
    },
    ASSETS: {
      fetch(request) {
        const types = {'.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.html':'text/html','.css':'text/css','.js':'text/javascript','.xml':'application/xml','.txt':'text/plain'};
        const {pathname} = new URL(request.url);
        const file = 'out' + (pathname === '/' ? '/index.html' : pathname);
        if (!/^out\/[\w.~/-]+$/.test(file) || !types[extname(file)] || !existsSync(file)) return new Response(null,{status:404});
        return new Response(readFileSync(file), {headers:{'Content-Type':types[extname(file)]}});
      }
    }
  };
}

export function preview(env) {
  return createServer(async (req,res) => {
    try {
      const host = '127.0.0.1:' + req.socket.localPort;
      if (req.headers.host !== host) { res.writeHead(403).end(); return; }
      const options = {method:req.method,headers:req.headers};
      if (!['GET','HEAD'].includes(req.method)) Object.assign(options,{body:req,duplex:'half'});
      const response = await worker.fetch(new Request('http://' + host + req.url, options), env, {waitUntil(){}});
      res.writeHead(response.status,Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch { res.writeHead(500).end(); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 8787);
  const keyFile = 'private/preview-key.txt';
  mkdirSync('private',{recursive:true});
  if (!existsSync(keyFile)) writeFileSync(keyFile, crypto.randomUUID(), {mode:0o600, flag:'wx'});
  const env = localEnv('.preview.sqlite', readFileSync(keyFile,'utf8').trim());
  preview(env).listen(port,'127.0.0.1',()=>console.log('Local preview at http://127.0.0.1:' + port));
}

