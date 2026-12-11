// Shared page shell: <head> + SEO, header with mega menus, mobile drawer, footer.
import fs from 'node:fs';
import { icon } from './icons.mjs';
import { SITE, SERVICES, INDUSTRIES, COMPANY_LINKS, NAV, GROUP } from '../data.mjs';

const IMAGES = JSON.parse(fs.readFileSync(new URL('../images.json', import.meta.url), 'utf8'));

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const ext = (href, text, cls = '') =>
  `<a href="${esc(href)}"${cls ? ` class="${cls}"` : ''} target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`;

// ---------------------------------------------------------------------------
// Responsive <picture> from the licensed image manifest
// ---------------------------------------------------------------------------
export function pic(key, { sizes = '100vw', eager = false, alt, cls = '' } = {}) {
  const m = IMAGES[key];
  if (!m) throw new Error(`Unknown image: ${key}`);
  const ws = m.widths;
  const set = (fmt) => ws.map((w) => `assets/img/${key}-${w}.${fmt} ${w}w`).join(', ');
  const largest = ws[ws.length - 1];
  const a = alt ?? m.alt;
  return `<picture${cls ? ` class="${cls}"` : ''}>` +
    `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
    `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
    `<img src="assets/img/${key}-${largest}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${largest}" height="${Math.round(largest * 9 / 16)}" alt="${esc(a)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">` +
    `</picture>`;
}
export const media = (key, opts = {}) =>
  `<div class="media${opts.tone === false ? '' : ' media--tone'}${opts.mcls ? ' ' + opts.mcls : ''}">${pic(key, opts)}${opts.tag ? `<span class="page-hero__tag">${opts.tag}</span>` : ''}</div>`;
export const imageManifest = IMAGES;

// ---------------------------------------------------------------------------
// Breadcrumbs (visible + JSON-LD)
// ---------------------------------------------------------------------------
export function crumbs(trail) {
  const items = [{ name: 'Home', href: 'index.html' }, ...trail];
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
    .map((c, i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(c.name)}</span></li>` : `<li><a href="${c.href}">${esc(c.name)}</a></li>`))
    .join('')}</ol></nav>`;
}
const abs = (href) => SITE.url + (href === 'index.html' ? '' : href);

function schema(page) {
  const org = {
    '@type': 'Organization', '@id': SITE.url + '#organization', name: SITE.name, legalName: SITE.legalName, url: SITE.url,
    logo: SITE.url + 'assets/brand/itserve-global-logo.png', telephone: SITE.phone, email: SITE.emailInfo,
    address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.locality, addressRegion: 'Telangana', postalCode: SITE.address.postalCode, addressCountry: SITE.address.country },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer support', telephone: SITE.phone, email: SITE.emailSupport, areaServed: 'IN', availableLanguage: 'English' },
      { '@type': 'ContactPoint', contactType: 'sales', telephone: SITE.phone, email: SITE.emailInfo, availableLanguage: 'English' },
    ],
  };
  const graph = [org, { '@type': 'WebSite', '@id': SITE.url + '#website', url: SITE.url, name: SITE.name, publisher: { '@id': SITE.url + '#organization' }, inLanguage: 'en-IN' }];
  graph.push({
    '@type': page.schemaType || 'WebPage', '@id': abs(page.path) + '#webpage', url: abs(page.path), name: page.title,
    description: page.description, isPartOf: { '@id': SITE.url + '#website' }, inLanguage: 'en-IN',
    ...(page.image ? { primaryImageOfPage: SITE.url + `assets/img/${page.image}-${IMAGES[page.image].widths.at(-1)}.jpg` } : {}),
  });
  if (page.trail) {
    const items = [{ name: 'Home', href: 'index.html' }, ...page.trail.map((t, i, arr) => (i === arr.length - 1 ? { ...t, href: page.path } : t))];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })) });
  }
  if (page.service) {
    graph.push({ '@type': 'Service', name: page.service.title, serviceType: page.service.title, description: page.description, url: abs(page.path), provider: { '@id': SITE.url + '#organization' }, areaServed: 'IN' });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

// ---------------------------------------------------------------------------
// <head>
// ---------------------------------------------------------------------------
function head(page, assets) {
  const url = abs(page.path);
  const img = page.image || 'hero-build';
  const ogImg = `${SITE.url}assets/img/${img}-${IMAGES[img].widths.at(-1)}.jpg`;
  const full = page.path === 'index.html' ? page.title : `${page.title} | ${SITE.name}`;
  return `<!DOCTYPE html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0c1222">
<meta name="color-scheme" content="light">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:alt" content="${esc(IMAGES[img].alt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="apple-touch-icon" href="favicon.png">
<link rel="preload" href="assets/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets.css}">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script type="application/ld+json">${schema(page)}</script>
</head>`;
}

// ---------------------------------------------------------------------------
// Header + mega menus
// ---------------------------------------------------------------------------
const cur = (page, href) => (page.path === href ? ' aria-current="page"' : '');

function megaServices(page) {
  return `<div class="mega" id="mega-services"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Services</p><h2>Build, run and modernise software</h2><p>Six engagement models covering the whole application lifecycle, from first release to long-term support.</p><a class="link" href="services.html"${cur(page, 'services.html')}>All services ${icon('arrow-right')}</a></div>
  <ul class="mega__grid">${SERVICES.map((s) => `<li><a class="mega-card" href="${s.href}"${cur(page, s.href)}><span class="mega-card__icon">${icon(s.icon)}</span><span class="mega-card__title">${s.title}</span><span class="mega-card__text">${s.summary}</span></a></li>`).join('')}</ul>
</div></div>`;
}
function megaIndustries(page) {
  return `<div class="mega" id="mega-industries"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Industries</p><h2>Software for the world’s essentials</h2><p>From citizen services to power plants: the sectors our applications support.</p><a class="link" href="industry.html"${cur(page, 'industry.html')}>Industry overview ${icon('arrow-right')}</a></div>
  <ul class="mega__grid">${INDUSTRIES.map((i) => `<li><a class="mega-card" href="industry.html#${i.id}"><span class="mega-card__icon">${icon(i.icon)}</span><span class="mega-card__title">${i.title}</span><span class="mega-card__text">${i.line}</span></a></li>`).join('')}</ul>
</div></div>`;
}
function megaCompany(page) {
  return `<div class="mega" id="mega-company"><div class="container mega__inner">
  <div class="mega__intro"><p class="label">Company</p><h2>IT Serve Global</h2><p>A Hyderabad software services company with over a decade of experience in eGovernance and enterprise applications.</p><a class="link" href="contact-us.php"${cur(page, 'contact-us.php')}>Contact us ${icon('arrow-right')}</a></div>
  <ul class="mega__grid">${COMPANY_LINKS.map((c) => `<li><a class="mega-card" href="${c.href}"${cur(page, c.href)}><span class="mega-card__icon">${icon(c.icon)}</span><span class="mega-card__title">${c.title}</span><span class="mega-card__text">${c.text}</span></a></li>`).join('')}
  <li class="mega__feature"><p><strong>Join Team ITSG.</strong> Bright people, challenging work, competitive packages.</p><a class="btn btn--signal" href="careers.html">See careers ${icon('arrow-right')}</a></li></ul>
</div></div>`;
}
const MEGA = { services: megaServices, industries: megaIndustries, company: megaCompany };

function header(page) {
  const items = NAV.map((n) => {
    const active = GROUP[n.key]?.has(page.path);
    if (n.mega) {
      return `<li class="primary-nav__item${active ? ' is-current' : ''}"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="mega-${n.mega}">${n.label}${icon('chevron-down')}</button>${MEGA[n.mega](page)}</li>`;
    }
    return `<li class="primary-nav__item"><a class="nav-link" href="${n.href}"${cur(page, n.href)}>${n.label}</a></li>`;
  }).join('');

  const sub = (id, links) => `<ul class="drawer__sub" id="${id}">${links}</ul>`;
  const dl = (href, text, ic) => `<li><a href="${href}"${cur(page, href)}>${icon(ic)}${text}</a></li>`;
  const drawer = `<nav class="drawer" id="drawer" aria-label="Mobile">
  <ul class="drawer__list">
    <li><a class="drawer__link" href="index.html"${cur(page, 'index.html')}>Home</a></li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-services">Services${icon('plus')}</button>${sub('dsub-services', dl('services.html', 'All services', 'layout') + SERVICES.map((s) => dl(s.href, s.title, s.icon)).join(''))}</li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-industries">Industries${icon('plus')}</button>${sub('dsub-industries', dl('industry.html', 'Industry overview', 'globe') + INDUSTRIES.map((i) => `<li><a href="industry.html#${i.id}">${icon(i.icon)}${i.title}</a></li>`).join(''))}</li>
    <li><button class="drawer__trigger" type="button" aria-expanded="false" aria-controls="dsub-company">Company${icon('plus')}</button>${sub('dsub-company', COMPANY_LINKS.filter((c) => c.href !== 'clients.html').map((c) => dl(c.href, c.title, c.icon)).join(''))}</li>
    <li><a class="drawer__link" href="clients.html"${cur(page, 'clients.html')}>Clients</a></li>
    <li><a class="drawer__link" href="contact-us.php"${cur(page, 'contact-us.php')}>Contact Us</a></li>
  </ul>
  <div class="drawer__foot">
    <a class="btn btn--signal" href="contact-us.php">Start a conversation ${icon('arrow-right')}</a>
    <div class="drawer__contact"><a href="tel:${SITE.phoneTel}">${SITE.phone}</a><a href="mailto:${SITE.emailInfo}">${SITE.emailInfo}</a></div>
  </div>
</nav>`;

  return `<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="container site-header__bar">
    <a class="brand" href="index.html"${page.path === 'index.html' ? ' aria-current="page"' : ''}><img src="assets/brand/itserve-global-logo.png" width="340" height="60" alt="IT Serve Global — home"></a>
    <nav class="primary-nav" aria-label="Main"><ul class="primary-nav__list">${items}</ul></nav>
    <a class="btn btn--signal header-cta" href="contact-us.php"${cur(page, 'contact-us.php')}>Contact Us ${icon('arrow-right')}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer"><span class="nav-toggle__bars" aria-hidden="true"><span></span><span></span><span></span></span><span class="nav-toggle__label">Menu</span></button>
  </div>
</header>
${drawer}`;
}

// ---------------------------------------------------------------------------
// Footer (light: the logo artwork is navy on transparent)
// ---------------------------------------------------------------------------
function footer(page) {
  const cta = page.footerCta === false ? '' : `<div class="container footer-cta">
    <h2>Have an application to build, run or modernise?</h2>
    <div class="footer-cta__side"><p>Tell us what you need. Our team in Gachibowli, Hyderabad will get back to you.</p>
    <div class="btn-row"><a class="btn btn--signal" href="contact-us.php">Contact Us ${icon('arrow-right')}</a><a class="btn btn--ghost" href="tel:${SITE.phoneTel}">${icon('phone')} ${SITE.phone}</a></div></div>
  </div>`;
  return `<footer class="site-footer">
  ${cta}
  <div class="container footer-main">
    <div class="footer-brand"><img src="assets/brand/itserve-global-logo.png" width="340" height="60" alt="IT Serve Global" loading="lazy"><p>Software solutions and managed applications: development, maintenance and support, migration and QA, for eGovernance and enterprise clients.</p></div>
    <div class="footer-col"><h2>Services</h2><ul>${SERVICES.map((s) => `<li><a href="${s.href}">${s.title}</a></li>`).join('')}</ul></div>
    <div class="footer-col"><h2>Company</h2><ul><li><a href="about-us.html">About ITSG</a></li><li><a href="teamITSG.html">Team ITSG</a></li><li><a href="careers.html">Careers</a></li><li><a href="partners.html">Partners</a></li><li><a href="industry.html">Industry</a></li><li><a href="clients.html">Clients</a></li><li><a href="contact-us.php">Contact Us</a></li></ul></div>
    <div class="footer-col"><h2>Reach us</h2><address class="footer-contact">
      <div>${icon('map-pin')}<span>${SITE.address.lines.join('<br>')}</span></div>
      <div>${icon('phone')}<a href="tel:${SITE.phoneTel}">${SITE.phone}</a></div>
      <div>${icon('mail')}<span><a href="mailto:${SITE.emailInfo}">${SITE.emailInfo}</a><br><a href="mailto:${SITE.emailSupport}">${SITE.emailSupport}</a></span></div>
    </address></div>
  </div>
  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} ${SITE.legalName} All rights reserved.</p>
    <ul><li><a href="credits.html">Image credits</a></li><li><a href="sitemap.xml">Sitemap</a></li></ul>
  </div>
  <div class="container" aria-hidden="true"><div class="footer-word"></div></div>
</footer>
<button class="to-top" type="button" aria-label="Back to top">${icon('arrow-up')}</button>`;
}

// ---------------------------------------------------------------------------
export function render(page, assets) {
  return `${head(page, assets)}
<body class="page-${page.path.replace(/\.(html|php)$/, '').toLowerCase()}">
${header(page)}
<main id="main" tabindex="-1">
${page.body}
</main>
${footer(page)}
<script src="${assets.js}" defer></script>
</body>
</html>
`;
}
