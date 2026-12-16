import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Tailwind runs through @tailwindcss/vite below. Through postcss.config.mjs
  // (which Next still uses) the build drops the `@source inline()` rules in
  // fumadocs-ui/css/preset.css, and the docs grid loses its layout classes.
  css: { postcss: { plugins: [] } },
  plugins: [
    tailwindcss(),
    // Compiles content/docs through the `fumadocs-mdx/macro` call in
    // src/lib/source.ts; the Vite counterpart of createMDX() in next.config.mjs.
    fumadocsMdx(),
    vinext({
      images: { optimizer: imagesOptimizer() },
      // The docs pages are rendered at build time and served from the Worker's
      // static assets; search, llms and OG routes still render per request.
      // See Hosting in CLAUDE.md.
      prerender: true,
      cache: { cdn: staticAssetsAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
