import { icon } from '../lib/icons.mjs';
import { heroSplit, btn } from '../lib/blocks.mjs';

const trail = [{ name: 'About Us', href: 'about-us.html' }, { name: 'Team ITSG', href: 'teamITSG.html' }];

const GLANCE = [
  ['target', 'Niche expertise', 'Handling software applications in niche areas, and understanding the business processes behind enterprise-wide applications.'],
  ['users', 'A closely knit core team', 'Proven experience in the IT field, with exposure to diverse application environments.'],
  ['shield', 'Quality and ethics', 'High-quality, ethical IT solutions, delivered at a competitive price.'],
  ['building', 'Clients of every size', 'From small and medium enterprises to new-generation technology companies.'],
];

export default {
  path: 'teamITSG.html',
  title: 'Team ITSG',
  description: 'Team ITSG: a closely knit core team with proven IT experience, competence in niche application areas and enterprise-wide business processes.',
  trail,
  image: 'team',
  body: `
${heroSplit({
  trail,
  label: 'Team ITSG',
  title: 'A closely knit team with <span class="mark">deep</span> application experience',
  lede: 'We have competence in handling software applications in niche areas, and in understanding the varied business processes behind enterprise-wide applications.',
  img: 'team',
  tag: `${icon('users')} Team ITSG`,
  actions: btn('careers.html', 'Join the team') + btn('contact-us.php', 'Contact Us', 'ghost', ''),
})}

<section class="section dark" aria-labelledby="people-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container two-col" style="position:relative">
    <div data-reveal><p class="label">Our people</p><h2 id="people-title">Proven experience, diverse environments</h2></div>
    <div data-reveal>
      <blockquote class="pull"><p>“Our team assures the delivery of high-quality and ethical IT solutions, at a competitive price, to every client we work with.”</p></blockquote>
      <div class="prose" style="margin-top:2rem"><p>Our core team at IT Serve Global is made up of closely knit employees with proven experience in the IT field and exposure to diverse application environments. Our clients range from small and medium enterprises to new-generation technology companies.</p></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="glance-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">At a glance</p><h2 id="glance-title">Team ITSG at a glance</h2></div><p>What clients can expect from the people behind every IT Serve Global engagement.</p></div>
    <ul class="grid grid--4">
      ${GLANCE.map(([ic, t, d], i) => `<li class="card" data-reveal style="--d:${i * 80}ms"><span class="card__num">0${i + 1}</span><span class="card__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="explore-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">More about ITSG</p><h2 id="explore-title">Keep exploring</h2></div></div>
    <ul class="grid grid--3">
      <li data-reveal><a class="card card--link" href="about-us.html"><span class="card__icon">${icon('compass')}</span><h3>About ITSG</h3><p>Who we are, what we build and our commitment to clients.</p><span class="link">Read more ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:80ms"><a class="card card--link" href="careers.html"><span class="card__icon">${icon('briefcase')}</span><h3>Careers</h3><p>Skilled people generating excellent results in technology.</p><span class="link">See careers ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:160ms"><a class="card card--link" href="partners.html"><span class="card__icon">${icon('handshake')}</span><h3>Partners</h3><p>The technology and business partners we work with.</p><span class="link">View partners ${icon('arrow-right')}</span></a></li>
    </ul>
  </div>
</section>
`,
};
