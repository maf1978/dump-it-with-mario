import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://dumpitwithmario.com",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  integrations: [tailwind(), sitemap()],
  vite: {
    ssr: {
      external: ["aria-query", "axobject-query"],
    },
    optimizeDeps: {
      exclude: ["aria-query", "axobject-query"],
    },
  },
});
