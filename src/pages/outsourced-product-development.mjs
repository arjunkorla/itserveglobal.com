import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('outsourced-product-development');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

const METHODS = [['AG', 'Agile'], ['SC', 'SCRUM'], ['RUP', 'Rational Unified Process'], ['XP', 'Extreme Programming'], ['WF', 'Waterfall'], ['CO', 'Co-development']];

export default {
  path: s.href,
  title: s.title,
  description: 'Outsourced product development by IT Serve Global: complete software products or product segments for start-ups, mid-size and established ISVs, using Agile, SCRUM, RUP, XP, Waterfall or co-development.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  label: `${s.phase} · Service 03`,
  title: 'Your product, engineered <span class="mark">with</span> you.',
  lede: 'Outsourced Product Development (OPD) means engaging a third-party team, usually an offshore development centre, to build a complete software product or segments of one. We take on specific activities, or all of them.',
  img: s.img,
  tag: `${icon(s.icon)} For ISVs`,
  actions: btn('contact-us.php', 'Talk about your product') + btn('#methods', 'Methodologies', 'ghost', ''),
})}

<section class="section" aria-labelledby="isv-title">
  <div class="container two-col">
    <div data-reveal><p class="label">For ISVs of every size</p><h2 id="isv-title">From start-up to established software vendor</h2></div>
    <div data-reveal>
      <p class="lede">Independent Software Vendors thrive on expertise in specific markets. We deliver value by choosing the right technology and aligning it with the business idea or product requirements.</p>
      <ol class="spectrum" aria-label="ISVs we cater to">
        <li><strong>Start-ups</strong><span>Turn a business idea into a first product.</span></li>
        <li><strong>Mid-size ISVs</strong><span>Add capacity for new modules and releases.</span></li>
        <li><strong>Established ISVs</strong><span>Engineer and maintain mature product lines.</span></li>
      </ol>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="deliver-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">How we deliver</p><h2 id="deliver-title">Built-in safeguards for your product</h2></div><p>OPD is a competitive field, which works in the client’s favour and drives excellence. Our solution accelerators, validated techniques and internal best practices are aimed at cost and time-to-market benefits for our clients.</p></div>
    <ul class="grid grid--3">
      <li class="card" data-reveal><span class="card__icon">${icon('shield')}</span><h3>Concurrent risk management</h3><p>Risks are identified and managed throughout development, not at the end.</p></li>
      <li class="card" data-reveal style="--d:80ms"><span class="card__icon">${icon('search')}</span><h3>Quality inspection</h3><p>Quality is checked continuously as the product takes shape.</p></li>
      <li class="card" data-reveal style="--d:160ms"><span class="card__icon">${icon('layers')}</span><h3>Product composition</h3><p>Components are assembled into a coherent product aligned to your requirements.</p></li>
    </ul>
  </div>
</section>

<section class="section" id="methods" aria-labelledby="method-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Development methodologies</p><h2 id="method-title">Fluent in the way your team works</h2></div><p>Our OPD engineering team is proficient in a range of software development methodologies. Applying the right one, with a strong team effort, is how we aim to earn a leading position in India and abroad.</p></div>
    <ul class="methods" data-reveal>
      ${METHODS.map(([a, n]) => `<li class="method"><abbr title="${n}">${a}</abbr><span>${n}</span></li>`).join('')}
    </ul>
  </div>
</section>

${relatedServices(s.href)}
`,
};
