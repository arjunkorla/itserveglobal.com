#!/usr/bin/env node
// ============================================================================
// IT Serve Global — zero-dependency static site build (Node 18+)
//
//   node build.mjs                 production build into dist/ (site at domain root)
//   node build.mjs --base=/sub/    build for a sub-folder (e.g. local XAMPP preview)
//
// Renders src/pages/*.mjs through the shared layout, bundles + fingerprints CSS
// and JS, copies src/public/, and generates sitemap.xml, robots.txt, .htaccess
// and docs/image-sources-and-licenses.md.
// ============================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const BASE = (process.argv.find((a) => a.startsWith('--base=')) || '--base=/').slice(7).replace(/\/?$/, '/');

const { render, imageManifest } = await import(pathToFileURL(path.join(SRC, 'lib/layout.mjs')));
const { SITE } = await import(pathToFileURL(path.join(SRC, 'data.mjs')));

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const files = (dir, ext) => fs.readdirSync(dir).filter((f) => f.endsWith(ext)).sort().map((f) => path.join(dir, f));

// --- 0. Clean dist (only the build output folder) ---------------------------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// --- 1. CSS bundle -----------------------------------------------------------
const css = files(path.join(SRC, 'css'), '.css').map(read).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
const cssName = `assets/css/site.${hash(css)}.css`;
write(path.join(DIST, cssName), css);

// --- 2. JS bundle --------------------------------------------------------------
const js = files(path.join(SRC, 'js'), '.js').map(read).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
const jsName = `assets/js/site.${hash(js)}.js`;
write(path.join(DIST, jsName), js);

// --- 3. Static files -----------------------------------------------------------
fs.cpSync(path.join(SRC, 'public'), DIST, { recursive: true });

// --- 4. Pages ------------------------------------------------------------------
const pages = [];
for (const f of files(path.join(SRC, 'pages'), '.mjs')) {
  const page = (await import(pathToFileURL(f))).default;
  if (!page) continue;
  let html = render(page, { css: cssName, js: jsName });
  if (page.base) html = html.replace('<head>\n', `<head>\n<base href="${BASE}">\n`);
  if (page.phpPrelude) html = read(path.join(SRC, page.phpPrelude)) + html;
  write(path.join(DIST, page.path), html);
  pages.push(page);
  console.log('page', page.path.padEnd(40), (html.length / 1024).toFixed(1) + ' KB');
}

// The inline "no-js -> js" switch needs a CSP hash
const inline = "document.documentElement.classList.replace('no-js','js')";
const inlineHash = crypto.createHash('sha256').update(inline).digest('base64');

// --- 5. sitemap.xml + robots.txt ------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter((p) => !p.noindex);
write(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${SITE.url}${p.path === 'index.html' ? '' : p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority ?? (p.path === 'index.html' ? '1.0' : '0.7')}</priority></url>`).join('\n')}
</urlset>
`);
write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}sitemap.xml\n`);

// --- 6. .htaccess -----------------------------------------------------------------
write(path.join(DIST, '.htaccess'), read(path.join(SRC, 'htaccess.tpl'))
  .replaceAll('{{BASE}}', BASE)
  .replaceAll('{{INLINE_HASH}}', inlineHash));

// --- 7. Image licence register (docs/, not deployed) ------------------------------
const rows = Object.entries(imageManifest).map(([key, m]) => {
  const files = m.widths.map((w) => `\`${key}-${w}.{avif,webp,jpg}\``).join(', ');
  const lic = m.license === 'cc0' ? `[CC0 ${m.license_version}](${m.license_url})` : m.license === 'pdm' ? `[Public Domain Mark](${m.license_url})` : `${m.license.toUpperCase()} ${m.license_version}`;
  const creator = m.creator ? (m.creator_url ? `[${m.creator}](${m.creator_url})` : m.creator) : '—';
  return `| \`${key}\` | ${files} | ${(m.title || '(untitled)').replace(/\|/g, '/')} | ${creator} | [${m.source}](${m.landing}) | ${lic} | ${m.original_size.join('×')} | ${m.used_for} | ${m.alt || '(decorative)'} |`;
});
write(path.join(ROOT, 'docs/image-sources-and-licenses.md'), `# Image sources and licences

_Generated by \`node build.mjs\` from \`src/images.json\` on ${today}. Do not edit by hand._

All photographs were found with the [Openverse API](https://api.openverse.org/) (a public, documented catalogue of openly licensed media)
filtered to **CC0 1.0 / Public Domain Mark only**, so no attribution is legally required and commercial use and modification are permitted.
Credits are still published on the site at [credits.html](../dist/credits.html) as good practice.

Selection rules applied:

- No identifiable people, no third-party logos or trademarks, no images of another company's office or staff presented as ITSG.
- No AI-generated imagery; no watermarks.
- Images are illustrative of the service or industry, never presented as ITSG premises, projects, clients or employees.

Each source was cropped to 16:9 and re-encoded as AVIF, WebP and JPEG at the widths listed (never upscaled).
The source page is linked so a higher-resolution original can be swapped in later (see "Known limitations" in \`docs/qa-report.md\`).

| Key | Files (\`assets/img/\`) | Title at source | Creator | Source page | Licence | Original px | Used for | Alt text |
|---|---|---|---|---|---|---|---|---|
${rows.join('\n')}

## Other assets

| Asset | Source | Licence |
|---|---|---|
| \`assets/brand/itserve-global-logo.png\`, \`favicon.png\` | IT Serve Global (from the live site, unmodified) | Owned by IT Serve Global |
| \`assets/fonts/space-grotesk-latin.woff2\` | Space Grotesk, Florian Karsten (via Google Fonts) | SIL Open Font License 1.1 (\`assets/fonts/OFL-spacegrotesk.txt\`) |
| \`assets/fonts/inter-latin.woff2\` | Inter, Rasmus Andersson (via Google Fonts) | SIL Open Font License 1.1 (\`assets/fonts/OFL-inter.txt\`) |
| \`assets/fonts/jetbrains-mono-latin.woff2\` | JetBrains Mono, JetBrains (via Google Fonts) | SIL Open Font License 1.1 (\`assets/fonts/OFL-jetbrainsmono.txt\`) |
| Line icons (inline SVG, \`src/lib/icons.mjs\`) | Drawn for this project | Project-owned |
`);

console.log(`\nBuilt ${pages.length} pages -> dist/  (base ${BASE})\n  ${cssName} ${(css.length / 1024).toFixed(1)} KB\n  ${jsName} ${(js.length / 1024).toFixed(1)} KB`);
