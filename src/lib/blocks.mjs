// Reusable section builders used by several pages.
import { icon } from './icons.mjs';
import { media, crumbs } from './layout.mjs';
import { SERVICES } from '../data.mjs';

/** Light editorial split hero with breadcrumbs and a framed image. */
export function heroSplit({ trail, label, title, lede, img, tag, actions = '', dark = false, sizes = '(max-width: 900px) 100vw, 46vw' }) {
  return `<section class="page-hero${dark ? ' page-hero--dark' : ''}">
  ${dark ? '<div class="gridlines" aria-hidden="true"></div><div class="glow glow--signal" aria-hidden="true"></div>' : ''}
  <div class="container">
    ${crumbs(trail)}
    <div class="page-hero__grid">
      <div>
        <p class="label">${label}</p>
        <h1>${title}</h1>
        <p class="lede">${lede}</p>
        ${actions ? `<div class="btn-row">${actions}</div>` : ''}
      </div>
      ${media(img, { eager: true, sizes, mcls: 'page-hero__media', tag })}
    </div>
  </div>
</section>`;
}

/** Big typographic hero (no image). */
export function heroType({ trail, label, title, lede, aside = '', dark = false }) {
  return `<section class="page-hero page-hero--type${dark ? ' page-hero--dark' : ''}">
  ${dark ? '<div class="gridlines" aria-hidden="true"></div><div class="glow glow--signal" aria-hidden="true"></div>' : ''}
  <div class="container">
    ${crumbs(trail)}
    <p class="label">${label}</p>
    <h1>${title}</h1>
    <div class="page-hero__foot"><p class="lede">${lede}</p>${aside}</div>
  </div>
</section>`;
}

/** "Other services" strip for service detail pages. */
export function relatedServices(currentHref) {
  return `<section class="section section--tight" aria-labelledby="related-title">
  <div class="container">
    <div class="head"><div><p class="label">Other services</p><h2 id="related-title">Explore the rest of the lifecycle</h2></div><p><a class="link" href="services.html">All services ${icon('arrow-right')}</a></p></div>
    <ul class="related">${SERVICES.filter((s) => s.href !== currentHref).map((s) => `<li><a href="${s.href}">${icon(s.icon)}<strong>${s.title}</strong><span>${s.phase}</span></a></li>`).join('')}</ul>
  </div>
</section>`;
}

export const svc = (slug) => SERVICES.find((s) => s.slug === slug);
export const btn = (href, text, variant = 'signal', ic = 'arrow-right') => `<a class="btn btn--${variant}" href="${href}">${text}${ic ? ' ' + icon(ic) : ''}</a>`;
