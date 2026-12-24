import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const { render, getSeo, routes, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js"))
);

const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
const seoBlock = /<!--seo:start-->[\s\S]*<!--seo:end-->/;
const rootDiv = '<div id="root"></div>';
if (!seoBlock.test(template) || !template.includes(rootDiv)) {
  throw new Error("index.html sem os marcadores seo:start/seo:end ou sem #root");
}

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function buildHead(seo) {
  const title = escape(seo.title);
  const tags = [`<title>${title}</title>`];

  if (seo.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
  } else {
    const description = escape(seo.description);
    const image = `${SITE_URL}/images/og-image.jpg`;
    tags.push(
      `<meta name="description" content="${description}" />`,
      '<meta name="robots" content="index, follow, max-image-preview:large" />',
      `<link rel="canonical" href="${seo.url}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${seo.url}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${image}" />`
    );
  }

  if (seo.preload) {
    tags.push(`<link rel="preload" as="image" href="${seo.preload}" fetchpriority="high" />`);
  }

  if (seo.structuredData.length > 0) {
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": seo.structuredData });
    tags.push(`<script type="application/ld+json">${json.replace(/</g, "\\u003c")}</script>`);
  }

  return tags.join("\n    ");
}

async function writePage(route, file) {
  const html = template
    .replace(seoBlock, () => buildHead(getSeo(route)))
    .replace(rootDiv, () => `<div id="root">${render(route)}</div>`);
  await fs.writeFile(path.join(dist, file), html);
}

for (const route of routes) {
  await writePage(route, route === "/" ? "index.html" : `${route.slice(1)}.html`);
}
await writePage("/404", "404.html");

const urls = routes
  .filter((route) => !getSeo(route).noindex)
  .map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`);
await fs.writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);

await fs.rm(ssrDir, { recursive: true });
console.log(`${routes.length} páginas pré-renderizadas + 404 + sitemap`);
