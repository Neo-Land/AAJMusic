// Builds the site to run under a sub-path of another site (a preview, before
// Alex's own domain exists) and copies it into that site's folder.
//
//   npm run build:prototype -- <target-dir>
//   e.g. npm run build:prototype -- ../ThisIsNehemias/public/prototypes/aajmusic
//
// The base path is the target's path below its "public" folder, so links and
// assets resolve. The preview is marked noindex (see Base.astro).
import { execSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";
import { resolve, relative, sep } from "node:path";

const target = process.argv[2];
if (!target) {
  console.error("Usage: npm run build:prototype -- <target-dir inside a public/ folder>");
  process.exit(1);
}

const abs = resolve(target);
const parts = abs.split(sep);
const pub = parts.lastIndexOf("public");
if (pub === -1) {
  console.error(`Target must be inside a "public" folder: ${abs}`);
  process.exit(1);
}
const base = "/" + parts.slice(pub + 1).join("/") + "/";
const out = resolve("dist-prototype");

console.log(`Building with base ${base}`);
execSync(`npx astro build --base ${base} --outDir "${out}"`, { stdio: "inherit" });

// The host site has its own robots.txt and sitemap; these would point at the wrong domain.
for (const f of ["robots.txt", "sitemap-index.xml", "sitemap-0.xml"]) rmSync(resolve(out, f), { force: true });

rmSync(abs, { recursive: true, force: true });
cpSync(out, abs, { recursive: true });
rmSync(out, { recursive: true, force: true });
console.log(`Copied to ${relative(process.cwd(), abs) || abs}`);
