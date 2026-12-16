import { build } from 'vite';
import { legacySections, oldPageDestination } from './site-routes.mjs';
import { writeFileSync } from 'node:fs';

// A plain static host can still send visitors from an old address to its section.
for (const oldPage of Object.keys(legacySections)) {
  const {page, anchor} = oldPageDestination('/' + oldPage);
  const location = page + '.html#' + anchor;
  writeFileSync('out/' + oldPage + '.html', `<!doctype html>
<html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${location}">
<link rel="canonical" href="https://www.stafidaanalytica.com/${page}">
<title>Page moved | Stafida Analytica</title>
<h1>Page moved</h1>
<p><a href="${location}">Continue to ${legacySections[oldPage][2].replaceAll('&', '&amp;')}</a></p>
</html>`);
}
// Bundle the shared React tree for D1-backed pages and the SQLite preview.
await build({
  configFile: false,
  publicDir: false,
  build: {
    ssr: 'src/worker-page.tsx',
    outDir: '.worker',
    rolldownOptions: {output: {entryFileNames: 'page.mjs'}}
  }
});
