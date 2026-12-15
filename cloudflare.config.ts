import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  // The Antarys AI account, which also holds the tryatlas.cc zone.
  accountId: "cfb4cbf13ff63dd60e3d8b24d5bb274c",
  worker: defineWorker({
    name: "docs-atlas",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-15",
    // Its own DNS record, which overrides the *.tryatlas.cc wildcard (Vercel) for this name.
    domains: ["docs.tryatlas.cc"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  }),
});
