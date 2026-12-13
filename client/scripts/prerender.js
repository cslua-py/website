// Writes the text-mode site (dist/lite/) after `vite build`; `npm run build` runs it.
// It bundles src/lite/entry-server.jsx with Vite, renders every route with the same React
// components the app uses and saves the result as static HTML, so text browsers (elinks, lynx,
// w3m), curl and visitors without JavaScript get real content.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SERVER_DIR = path.join(ROOT, "node_modules/.cache/cslua-lite");
const LITE_DIR = path.join(ROOT, "dist/lite");

await build({
  root: ROOT,
  logLevel: "warn",
  build: { ssr: "src/lite/entry-server.jsx", outDir: SERVER_DIR, emptyOutDir: true, copyPublicDir: false },
});
const { ROUTES, renderLite } = await import(pathToFileURL(path.join(SERVER_DIR, "entry-server.js")).href);

// The text-mode site has no images: drop <img>, the preloads React adds for them, and the
// initials that stand in for a missing photo. Also drop the comments React leaves between
// neighboring pieces of text and the attribute the router adds for client-side navigation.
// Links inside /lite get a trailing slash, because "/lite/about/" is served from
// dist/lite/about/index.html by any static host, while "/lite/about" depends on how the host
// treats directories.
const clean = (html) =>
  html
    .replace(/<img\b[^>]*>/g, "")
    .replace(/<link\b[^>]*>/g, "")
    .replace(/<span class="avatar [^"]*"[^>]*>[^<]*<\/span>/g, "")
    .replaceAll("<!-- -->", "")
    .replaceAll(' data-discover="true"', "")
    // The buttons of a call to action are kept apart by CSS in the app; here they need a separator.
    .replace(/<div class="cta">.*?<\/div>/g, (block) => block.replaceAll("</a><a ", "</a> · <a "))
    .replace(/href="(\/lite(?:\/[^"?#]*)?)"/g, (_, href) => `href="${href.endsWith("/") ? href : `${href}/`}"`);

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const document = ({ html, title }) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${escapeHtml(title)}</title>
</head>
<body>
${clean(html)}
</body>
</html>
`;

rmSync(LITE_DIR, { recursive: true, force: true });
for (const route of ROUTES) {
  const file = path.join(LITE_DIR, route, "index.html");
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, document(await renderLite(route)));
}
rmSync(SERVER_DIR, { recursive: true, force: true });

console.log(`Text-mode site: ${ROUTES.length} pages written to dist/lite/.`);
