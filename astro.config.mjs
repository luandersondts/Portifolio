import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://luandersondantas.com.br",
  integrations: [sitemap()],
  build: { inlineStylesheets: "always" },
  trailingSlash: "ignore",
});
