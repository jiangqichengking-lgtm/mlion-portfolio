import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site:
    process.env["PUBLIC_SITE_URL"] ||
    (process.env.PAGES_BASE
      ? "http://localhost:4322"
      : "http://localhost:4321"),
  base: process.env.PAGES_BASE || "/",
  trailingSlash: "always",
  vite: { plugins: [tailwind()] },
});
