import { heroType } from '../lib/blocks.mjs';
import { imageManifest, esc, ext } from '../lib/layout.mjs';

const trail = [{ name: 'Image credits', href: 'credits.html' }];
const licence = (m) => (m.license === 'cc0' ? ext(m.license_url, `CC0 ${m.license_version}`) : m.license === 'pdm' ? ext(m.license_url, 'Public Domain Mark') : esc(m.license));

export default {
  path: 'credits.html',
  title: 'Image credits',
  description: 'Credits and licences for the photography and fonts used on the IT Serve Global website.',
  trail,
  priority: '0.2',
  footerCta: false,
  body: `
${heroType({
  trail,
  label: 'Credits',
  title: 'Image <span class="mark">credits.</span>',
  lede: 'Photography on this website is illustrative and released into the public domain (CC0 / Public Domain Mark) by its creators. Attribution is not required, but we credit every image here with thanks. Photographs do not depict IT Serve Global premises, staff, clients or projects.',
})}

<section class="section section--tight" style="padding-top:0" aria-labelledby="photo-title">
  <div class="container">
    <h2 id="photo-title" class="sr-only">Photographs</h2>
    <div class="table-wrap">
      <table class="credits">
        <thead><tr><th scope="col">Image</th><th scope="col">Title and creator</th><th scope="col">Source</th><th scope="col">Licence</th><th scope="col">Used for</th></tr></thead>
        <tbody>
          ${Object.entries(imageManifest).map(([key, m]) => `<tr>
            <td><img src="assets/img/${key}-640.jpg" width="640" height="360" alt="" loading="lazy" decoding="async"></td>
            <td><strong>${esc(m.title || 'Untitled')}</strong><br>${m.creator ? (m.creator_url ? ext(m.creator_url, esc(m.creator)) : esc(m.creator)) : 'Unknown creator'}</td>
            <td>${ext(m.landing, esc(m.source))}</td>
            <td>${licence(m)}</td>
            <td>${esc(m.used_for)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <h2 style="font-size:var(--fs-xl);margin-top:3rem">Fonts</h2>
    <p>Space Grotesk, Inter and JetBrains Mono, used under the SIL Open Font License 1.1. Licence texts: ${['spacegrotesk', 'inter', 'jetbrainsmono'].map((f) => `<a href="assets/fonts/OFL-${f}.txt">${f}</a>`).join(', ')}.</p>
  </div>
</section>
`,
};
