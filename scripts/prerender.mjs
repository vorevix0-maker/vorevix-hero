// Writes one HTML file per route into dist/ after `vite build`, so crawlers and
// link previews get each page's real title, meta tags and content without
// running JavaScript. Run through `npm run build`.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const serverEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, prerenderRoutes } = await import(pathToFileURL(serverEntry).href);

const template = await readFile(path.join(distDir, "index.html"), "utf8");
const rootMarker = '<div id="root"></div>';
const titlePattern = /<title[^>]*>[\s\S]*?<\/title>/;

if (!template.includes(rootMarker) || !titlePattern.test(template)) {
  throw new Error("dist/index.html is missing the #root element or <title>.");
}

// React 19 emits <title>, <meta>, <link> and JSON-LD at the start of the
// rendered string. Move them into <head>, tagged so main.jsx can remove them
// before React adds its own copies on the client.
const headTagPattern =
  /^(?:<title>[\s\S]*?<\/title>|<meta[^>]*\/>|<link[^>]*\/>|<script type="application\/ld\+json">[\s\S]*?<\/script>)/;

function splitHeadTags(rendered) {
  const headTags = [];
  let body = rendered;
  let match = body.match(headTagPattern);

  while (match) {
    headTags.push(match[0].replace(/^<(\w+)/, '<$1 data-prerendered=""'));
    body = body.slice(match[0].length);
    match = body.match(headTagPattern);
  }

  return { headTags, body };
}

function buildPage(pathname, { stripCanonical = false } = {}) {
  const { headTags, body } = splitHeadTags(render(pathname).html);
  const kept = stripCanonical
    ? headTags.filter((tag) => !tag.includes('rel="canonical"'))
    : headTags;
  const title = kept.find((tag) => tag.startsWith("<title")) || "";

  if (!title) {
    throw new Error(`${pathname} rendered without a <title>.`);
  }

  return {
    title,
    html: body,
    page: template
      .replace(titlePattern, () => kept.join("\n    "))
      .replace(rootMarker, () => `<div id="root">${body}</div>`),
  };
}

// The untouched SPA shell, for client-only routes such as /dashboard.
await writeFile(path.join(distDir, "app-shell.html"), template);

const problems = [];

for (const route of prerenderRoutes) {
  const { title, html, page } = buildPage(route);

  if (title.includes("Page Not Found")) {
    problems.push(`${route} rendered the 404 page`);
  }
  if (!html.includes("<h1")) {
    problems.push(`${route} has no <h1>`);
  }

  const outDir = route === "/" ? distDir : path.join(distDir, route);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), page);
}

const notFound = buildPage("/404", { stripCanonical: true });
await writeFile(path.join(distDir, "404.html"), notFound.page);

// Every sitemap URL must have a prerendered file, or it would return 404.
const sitemap = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
for (const [, loc] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const pathname = new URL(loc).pathname.replace(/(.)\/$/, "$1");
  if (!prerenderRoutes.includes(pathname)) {
    problems.push(`sitemap lists ${pathname}, which is not in prerenderRoutes`);
  }
}

if (problems.length > 0) {
  throw new Error(`Prerender failed:\n- ${problems.join("\n- ")}`);
}

console.log(`Prerendered ${prerenderRoutes.length} routes, 404.html and app-shell.html`);
