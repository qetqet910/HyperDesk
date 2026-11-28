import { defineConfig } from "vite";

// A static page: index.html plus public/ (the design kit in public/kit, the app screens in
// public/shots, page.css and i18n.js). Vite only copies and minifies; nothing is bundled.
export default defineConfig({
  build: { assetsDir: "_vite", modulePreload: { polyfill: false } },
});
