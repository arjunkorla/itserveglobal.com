import { icon } from '../lib/icons.mjs';
import { SERVICES } from '../data.mjs';

export default {
  path: '404.html',
  title: 'Page not found',
  description: 'The page you are looking for may have been moved or no longer exists.',
  noindex: true,
  base: true, // served for any missing URL, so relative links need a <base>
  footerCta: false,
  body: `
<section class="nf" aria-labelledby="nf-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="glow glow--signal" aria-hidden="true" style="right:-20vmax;top:-30vmax"></div>
  <div class="container">
    <p class="nf__code" aria-hidden="true">404</p>
    <h1 id="nf-title">Page not found</h1>
    <p>The page you are looking for may have been moved or no longer exists. Use the links below to continue browsing IT Serve Global.</p>
    <div class="btn-row"><a class="btn btn--signal" href="index.html">Go to Home ${icon('arrow-right')}</a><a class="btn btn--ghost-light" href="services.html">Our Services</a><a class="btn btn--ghost-light" href="contact-us.php">Contact Us</a></div>
    <nav class="nf__links" aria-label="Popular pages">${SERVICES.map((s) => `<a href="${s.href}">${s.title}</a>`).join('')}<a href="industry.html">Industry</a><a href="clients.html">Clients</a></nav>
  </div>
</section>
`,
};
