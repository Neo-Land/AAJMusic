// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// TODO: replace with the real domain once it's bought on Cloudflare.
const SITE_URL = "https://aajmusic.pages.dev";

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  // External CSS files only, so hosts with a strict style-src CSP can serve it.
  build: { inlineStylesheets: "never" },
  vite: {
    plugins: [tailwindcss()],
    // Never inline scripts: keeps the page compatible with a no-inline-script CSP.
    build: { assetsInlineLimit: 0 },
  },
});
