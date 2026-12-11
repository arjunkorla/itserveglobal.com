import { icon } from '../lib/icons.mjs';
import { heroType, btn } from '../lib/blocks.mjs';
import { INDUSTRIES } from '../data.mjs';

const ROLES = ['Engineers', 'Architects', 'Designers', 'Contractors', 'IT managers', 'Operators', 'Maintenance engineers'];

export default {
  path: 'about-us.html',
  title: 'About ITSG',
  description: 'About IT Serve Global: a Hyderabad software development company building lifecycle applications for eGovernance, healthcare, automobiles, power, infrastructure and mining.',
  trail: [{ name: 'About Us', href: 'about-us.html' }],
  image: 'hero-connect',
  body: `
${heroType({
  trail: [{ name: 'About Us', href: 'about-us.html' }],
  label: 'About ITSG',
  title: 'Software for the people who keep the world <span class="mark">running.</span>',
  lede: 'IT Serve Global is a software development company supporting the organisations accountable for creating and managing the world’s essentials, from healthcare to automobiles, eGovernance to power generation, and infrastructure to mining.',
  aside: `<div class="btn-row">${btn('services.html', 'Our services')}${btn('contact-us.php', 'Contact Us', 'ghost', '')}</div>`,
})}

<section class="section section--tight" aria-labelledby="what-title">
  <div class="container two-col">
    <div data-reveal><p class="label">What we build</p><h2 id="what-title">Applications for the whole lifecycle of a business</h2></div>
    <div class="prose" data-reveal>
      <p class="big">We build applications for the complete lifecycle of a client’s business, shaped around the professionals who will work on it, and with it, for the long term.</p>
      <p>Comprehensive, integrated applications are built on an accessible platform. Every solution is designed so that information flows between production processes and project team members, enabling interoperability and collaboration.</p>
      <ul class="chips" aria-label="Who our applications serve" style="margin-top:1.5rem">${ROLES.map((r) => `<li>${r}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="facts-title">
  <div class="container">
    <h2 id="facts-title" class="sr-only">ITSG at a glance</h2>
    <ul class="facts" data-reveal>
      <li><strong>Over a decade</strong><span>of experience across industry verticals</span></li>
      <li><strong>Six service lines</strong><span>from development to QA and testing</span></li>
      <li><strong>Six industries</strong><span>from eGovernance to mining</span></li>
      <li><strong>24x7</strong><span>application tracking for the systems we maintain</span></li>
    </ul>
  </div>
</section>

<section class="section paper-2" aria-labelledby="ind-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Industries</p><h2 id="ind-title">Where our software works</h2></div><p>Industry verticals we have served include eGovernance, eProcurement, human resources and financial services.</p></div>
    <ul class="grid grid--3">
      ${INDUSTRIES.map((ind, i) => `<li data-reveal style="--d:${(i % 3) * 80}ms"><a class="card card--link" href="industry.html#${ind.id}"><span class="card__icon">${icon(ind.icon)}</span><h3>${ind.title}</h3><p>${ind.line}</p><span class="link">Read more<span class="sr-only"> about ${ind.title}</span> ${icon('arrow-right')}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section dark" aria-labelledby="commit-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container two-col" style="position:relative">
    <div data-reveal><p class="label">Our commitment</p><h2 id="commit-title">Flawless software, paired with exceptional support</h2></div>
    <div data-reveal>
      <blockquote class="pull"><p>“Our assurance to clients goes beyond delivering integrated software: we aspire to pair our applications with exceptional service and support.”</p></blockquote>
      <div class="prose" style="margin-top:2rem">
        <p>Clients have access to our technical support team. We are a professional services organisation committed to constant learning through product training, seminars and regular programmes, reflecting our commitment to today’s and tomorrow’s infrastructure professionals.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="more-title">
  <div class="container two-col">
    <div data-reveal><p class="label">More than a software company</p><h2 id="more-title">Committed operating members of the community</h2></div>
    <div class="prose" data-reveal>
      <p class="big">Our emphasis on commitment makes us much more than a software company. We take pride in being committed operating members of the community we work in.</p>
      <p>IT Serve Global Pvt. Ltd. has over a decade of experience in industry verticals such as eGovernance, eProcurement, human resources and financial services. We provide software solutions and managed applications, and offer development services including:</p>
      <ul class="checklist" style="margin-top:1rem">
        <li>${icon('check-circle')}<span>Application development and outsourcing</span></li>
        <li>${icon('check-circle')}<span>Maintenance and support</span></li>
        <li>${icon('check-circle')}<span>Migration and upgrade</span></li>
        <li>${icon('check-circle')}<span>QA and testing</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="explore-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">More about ITSG</p><h2 id="explore-title">Keep exploring</h2></div></div>
    <ul class="grid grid--3">
      <li data-reveal><a class="card card--link" href="teamITSG.html"><span class="card__icon">${icon('users')}</span><h3>Team ITSG</h3><p>A closely knit core team with proven experience in the IT field.</p><span class="link">Meet the team ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:80ms"><a class="card card--link" href="careers.html"><span class="card__icon">${icon('briefcase')}</span><h3>Careers</h3><p>Skilled people generating excellent results in technology.</p><span class="link">See careers ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:160ms"><a class="card card--link" href="partners.html"><span class="card__icon">${icon('handshake')}</span><h3>Partners</h3><p>The technology and business partners we work with.</p><span class="link">View partners ${icon('arrow-right')}</span></a></li>
    </ul>
  </div>
</section>
`,
};
