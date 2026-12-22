// Runs after `vite build`. GitHub Pages has no server-side routing, so every
// page needs its own HTML file for direct visits and refreshes to work.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { NOT_FOUND_TITLE, SITE_URL, pages } from "../src/data/site.js";

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const template = readFileSync("dist/index.html", "utf8");
const TITLE_TAG = /<title>.*?<\/title>/s;
if (!TITLE_TAG.test(template)) throw new Error("No <title> in dist/index.html");

// GitHub Pages redirects /projects to /projects/, so list the final address
const urlFor = (path) => SITE_URL + (path === "/" ? "/" : `${path}/`);

for (const { path, title, description } of pages) {
  const url = urlFor(path);
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/img/social-card.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(
    `dist${path === "/" ? "" : path}/index.html`,
    template.replace(TITLE_TAG, () => head),
  );
}

writeFileSync(
  "dist/404.html",
  template.replace(TITLE_TAG, `<title>${NOT_FOUND_TITLE}</title>`),
);
writeFileSync(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${urlFor(path)}</loc></url>`).join("\n")}
</urlset>
`,
);
