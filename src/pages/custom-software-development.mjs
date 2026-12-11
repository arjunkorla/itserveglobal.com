import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('custom-software-development');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

const SIGNS = [
  'You adopted off-the-shelf software, but it still doesn’t do everything you need.',
  'Business processes have to be bent to suit the software, not the other way round.',
  'Unwanted features and options slow the software down and make it harder to use.',
  'Some or all business data is tracked, stored and used in Excel spreadsheets.',
  'Several applications have to be combined to do work that belongs in one.',
  'Extra staff perform processes that could be computerised or automated.',
  'You can’t produce the range of reports you need to grow the business.',
];

const ADV = [
  ['gauge', 'Increase employee efficiency', 'Automation turns work that takes hours into minutes, so the same team accomplishes more.'],
  ['merge', 'Integrate business methodologies', 'Bringing departments into one application saves time and money, improves accountability and simplifies training.'],
  ['coins', 'Lessen overheads', 'Automating a process reduces the effort the organisation needs, lowering overall spending.'],
  ['smile', 'Enhance customer experience', 'Software designed around your customers improves their experience, and with it retention and referrals.'],
  ['chart', 'Access and improve analytical data', 'Accurate data for any report is at your fingertips, and you control who can access it.'],
  ['trending-up', 'Win over your competitors', 'Lower overheads, better customer service and greater efficiency give you an edge over competitors of any scale.'],
  ['key', 'Forget renewals and yearly licence costs', 'No recurring licence or subscription fees: spend the same budget improving the features that benefit your business.'],
];

export default {
  path: s.href,
  title: s.title,
  description: 'Custom software development by IT Serve Global: tailor-made applications built around your needs, budget, schedule and existing infrastructure, from standalone apps to client-server data systems.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  label: `${s.phase} · Service 01`,
  title: 'Turning tough problems into <span class="mark">brilliant</span> software.',
  lede: 'Every great business runs on core applications. Off-the-shelf software rarely fits exactly, so we build what does: everything from small standalone applications to effective client-server data systems.',
  img: s.img,
  tag: `${icon(s.icon)} ${s.title}`,
  actions: btn('contact-us.php', 'Discuss your application') + btn('#advantages', 'See the advantages', 'ghost', ''),
})}

<section class="section" aria-labelledby="signs-title">
  <div class="container two-col">
    <div class="sticky-intro" data-reveal>
      <p class="label">When to go custom</p>
      <h2 id="signs-title">Seven signs you need a tailor-made application</h2>
      <p class="lede">A business should consider a custom application when one or more of these sounds familiar.</p>
    </div>
    <div>
      <ol class="symptoms" data-reveal>${SIGNS.map((t) => `<li>${t}</li>`).join('')}</ol>
      <div class="callout" data-reveal>${icon('alert-circle')}<p><strong>And the questions go unanswered.</strong> Existing software often can’t tell you what percentage of leads become customers, or how productively employees spend their time.</p></div>
    </div>
  </div>
</section>

<section class="section dark" id="advantages" aria-labelledby="adv-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container" style="position:relative">
    <div class="head" data-reveal><div><p class="label">Advantages</p><h2 id="adv-title">What custom software gives back</h2></div><p>Software that reduces overheads, improves service and increases efficiency, built for the way your organisation actually works.</p></div>
    <ol class="bento">
      ${ADV.map(([ic, t, d], i) => `<li data-reveal style="--d:${(i % 3) * 80}ms"><span class="bento__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p>${icon(ic)}</li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="proc-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Our process</p><h2 id="proc-title">From planning to maintenance</h2></div>
    <div data-reveal>
      <p class="lede">Our team combines technical expertise, functional knowledge, result orientation and experience. We focus on the customer and design every solution around their requirements.</p>
      <ul class="chips" style="margin-top:1.5rem"><li>Planning</li><li>Selection of technology</li><li>GUI design</li><li>System implementation</li><li>Testing</li><li>Deployment</li><li>Maintenance</li></ul>
    </div>
  </div>
</section>

${relatedServices(s.href)}
`,
};
