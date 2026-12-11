import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('reengineering-migration');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

const ADV = [
  'An established, well-defined methodology for reengineering and migration.',
  'Up-to-date migration tools, backed by a strong talent base and development expertise.',
  'Factory-model functionality in migration and reengineering.',
  'Lessons from earlier reengineering and migration work, applied from day one.',
  'A tool-based approach that reduces manual effort and lowers the cost of migration.',
  'Firm, secure vendor partnerships that cross-pollinate best practices.',
  'Greater predictability, thanks to a uniform process.',
];

export default {
  path: s.href,
  title: s.title,
  description: 'Software reengineering and migration by IT Serve Global: reengineer every module of an application and move it to cloud, mobile and web platforms with a tool-based, cost-efficient approach.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  label: `${s.phase} · Service 05`,
  title: 'Give proven applications a <span class="mark">new</span> platform.',
  lede: 'Our reengineering and migration services interpret customer requirements through leading-edge technology, with the techniques and experience to reengineer every module of an application.',
  img: s.img,
  tag: `${icon(s.icon)} Cloud · Mobile · Web`,
  actions: btn('contact-us.php', 'Plan a migration') + btn('#approach', 'Our approach', 'ghost', ''),
})}

<section class="section" aria-labelledby="path-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">The migration path</p><h2 id="path-title">Every module, moved forward</h2></div><p>Our engineering team has experience across cloud, mobile and web-based platforms. We offer work-for-hire services on any software project, backed by strong delivery, consulting capability, and modern tools and frameworks.</p></div>
    <div class="migrate" data-reveal>
      <div class="migrate__from"><strong>Existing application</strong><span class="migrate__mod">Module A</span><span class="migrate__mod">Module B</span><span class="migrate__mod">Module C</span><span class="migrate__mod">Data &amp; integrations</span></div>
      <div class="migrate__arrow" aria-hidden="true"><span>Reengineer</span></div>
      <div class="migrate__to"><strong>Target platforms</strong><span class="migrate__target">${icon('cloud')} Cloud</span><span class="migrate__target">${icon('smartphone')} Mobile</span><span class="migrate__target">${icon('globe')} Web</span></div>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="vert-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Verticals</p><h2 id="vert-title">Experience across verticals</h2></div>
    <div data-reveal>
      <p class="lede">Our team has worked on platforms in a range of verticals.</p>
      <ul class="chips" style="margin-top:1.5rem"><li>Healthcare</li><li>Entertainment</li><li>Finance</li><li>Hospitality</li><li>Travel</li><li>Retail</li></ul>
    </div>
  </div>
</section>

<section class="section dark" id="approach" aria-labelledby="adv-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container two-col" style="position:relative">
    <div class="sticky-intro" data-reveal><p class="label">Advantages</p><h2 id="adv-title">A principled, cost-efficient approach</h2><p class="lede">What our approach to reengineering and migration brings to every project.</p></div>
    <ol class="checklist" data-reveal>
      ${ADV.map((a) => `<li style="padding:1.1rem 0;border-bottom:1px solid var(--line-dark)">${icon('check-circle')}<span>${a}</span></li>`).join('')}
    </ol>
  </div>
</section>

${relatedServices(s.href)}
`,
};
