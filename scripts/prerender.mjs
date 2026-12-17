// Runs after `vite build`. Saves the real HTML of every page in the sitemap, with
// its own title, description, share image and structured data, so Google and
// WhatsApp can read the site without running JavaScript.
//   /            -> dist/index.html
//   /blog/x      -> dist/pages/blog/x.html   (served at /blog/x by .htaccess)
//   anything else-> dist/404.html
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const SITE = 'https://codeboomz.com';

const { render, LANDING, landingPath } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const shell = readFileSync(join(dist, 'index.html'), 'utf8');
const routes = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(SITE, '') || '/');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headHtml(h) {
  return [
    `<title>${esc(h.title)}</title>`,
    ...h.metas.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${esc(value)}" />`),
    h.canonical && `<link rel="canonical" href="${esc(h.canonical)}" />`,
    h.jsonLd && `<script type="application/ld+json" id="page-jsonld">${h.jsonLd.replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
}

function build(path, file, dataPath = path) {
  const { html, head } = render(path);
  if (!head) throw new Error(`${path}: page has no <Seo>`);
  const marker = /<!-- page head: start[\s\S]*?page head: end -->/;
  if (!marker.test(shell) || !shell.includes('<div id="root"></div>')) throw new Error('index.html markers missing');
  const image = head.metas.find(([, k]) => k === 'og:image')[2].replace(SITE, '');
  if (!existsSync(join(dist, image))) {
    throw new Error(`${path}: share image ${image} is missing. Run: python scripts/generate-og.py`);
  }
  if (/to confirm|\[confirm/i.test(html)) throw new Error(`${path}: an unconfirmed placeholder is visible`);
  const out = shell
    .replace(marker, () => headHtml(head))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${dataPath}">${html}</div>`);
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, out);
  return head;
}

const titles = new Map();
for (const r of routes) {
  const head = build(r, r === '/' ? 'index.html' : `pages${r}.html`);
  if (head.metas.some(([, k, v]) => k === 'robots' && v.includes('noindex'))) throw new Error(`${r} is in the sitemap but noindex`);
  if (titles.has(head.title)) throw new Error(`${r} and ${titles.get(head.title)} share the title "${head.title}"`);
  titles.set(head.title, r);
}
// Google Ads landing pages: prerendered, but noindex and not in the sitemap.
for (const c of LANDING) build(landingPath(c), `pages${landingPath(c)}.html`);
build('/page-not-found', '404.html', '404');
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${routes.length} pages + 404`);
