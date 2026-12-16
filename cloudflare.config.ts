import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "stafida-website",
    entrypoint: "./worker.mjs",
    compatibilityDate: "2026-12-08",
    assets: { htmlHandling: "none", runWorkerFirst: true },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({name:"stafida-enquiries"}),
      INBOX_TOKEN: bindings.secret()
    }
  }
});
