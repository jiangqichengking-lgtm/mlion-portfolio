import { build } from "astro";
import { writeFileSync } from "node:fs";

process.env.PAGES_BASE = "/mlion-portfolio/";
await build({ outDir: "./pages-dist" });
writeFileSync("pages-dist/.nojekyll", "");
