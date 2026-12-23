import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://dumpitwithmario.com",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  integrations: [
    tailwind(),
    sitemap({
      // La página de inicio es public/index.html (el rediseño), que el sitemap no ve sola.
      customPages: ["https://dumpitwithmario.com/"],
      // La página de inicio anterior queda guardada, pero fuera del sitemap.
      filter: (page) => !page.includes("/inicio-anterior/"),
    }),
  ],
  vite: {
    ssr: {
      external: ["aria-query", "axobject-query"],
    },
    optimizeDeps: {
      exclude: ["aria-query", "axobject-query"],
    },
  },
});
