import { cloudflare } from '@cloudflare/vite-plugin';
import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: 'out',
  build: {outDir: '.cloudflare/build'},
  plugins: [cloudflare()]
});
