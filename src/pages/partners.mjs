import { icon } from '../lib/icons.mjs';
import { heroType, btn } from '../lib/blocks.mjs';
import { PARTNERS } from '../data.mjs';

const trail = [{ name: 'About Us', href: 'about-us.html' }, { name: 'Partners', href: 'partners.html' }];
// Typographic monogram instead of third-party logos (no trademark use)
const mono = (name) => name.replace(/Pvt Ltd/, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default {
  path: 'partners.html',
  title: 'Partners',
  description: 'The technology and business partners of IT Serve Global: Ceragon Networks, Cambridge Technology Enterprises, eCentric Solutions, Vupadhi Techno Services, Nokia Siemens Networks and Raminfo.',
  trail,
  image: 'partners',
  body: `
${heroType({
  trail,
  label: 'Partners',
  title: 'Stronger <span class="mark">together.</span>',
  lede: 'The technology and business partners of IT Serve Global, spanning wireless backhaul, cloud solutions, government IT, eProcurement and citizen services.',
  aside: btn('contact-us.php', 'Partner with us'),
})}

<section class="section section--tight" aria-label="Partner list">
  <div class="container">
    <ul class="partner-grid">
      ${PARTNERS.map((p, i) => `<li class="partner" data-reveal style="--d:${(i % 3) * 80}ms">
        <div class="partner__top"><span class="partner__mono" aria-hidden="true">${mono(p.name)}</span><span class="partner__focus">${p.focus}</span></div>
        <h2>${p.name}</h2>
        <p>${p.text}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="explore-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">More about ITSG</p><h2 id="explore-title">Keep exploring</h2></div></div>
    <ul class="grid grid--3">
      <li data-reveal><a class="card card--link" href="about-us.html"><span class="card__icon">${icon('compass')}</span><h3>About ITSG</h3><p>Who we are, what we build and our commitment to clients.</p><span class="link">Read more ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:80ms"><a class="card card--link" href="teamITSG.html"><span class="card__icon">${icon('users')}</span><h3>Team ITSG</h3><p>A closely knit core team with proven experience in the IT field.</p><span class="link">Meet the team ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:160ms"><a class="card card--link" href="clients.html"><span class="card__icon">${icon('landmark')}</span><h3>Clients</h3><p>The public-sector organisations we have served.</p><span class="link">View clients ${icon('arrow-right')}</span></a></li>
    </ul>
  </div>
</section>
`,
};
