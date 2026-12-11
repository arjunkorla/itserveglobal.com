import { icon } from '../lib/icons.mjs';
import { heroSplit, btn } from '../lib/blocks.mjs';
import { media } from '../lib/layout.mjs';
import { SERVICES } from '../data.mjs';

const trail = [{ name: 'Services', href: 'services.html' }];

const DETAIL = {
  'custom-software-development': 'ITSG has the expertise, experience and resources to develop custom applications that suit your needs, budget, schedule and existing infrastructure. Our process covers planning, selection of technology, GUI design, system implementation, testing, deployment and maintenance.',
  'mobile-application-development': 'An experienced, skilled team for designing, building and deploying cross-platform enterprise mobile apps on iOS, Android and Windows: the operating systems people find most convenient to use.',
  'outsourced-product-development': 'Engage us to build a complete software product, or the segments of one, with concurrent risk management, quality inspection and product composition built into delivery.',
  'software-maintenance-services': 'Maintenance is not just correction; it is the modification of a software product. Our services help you get the maximum from your applications, reconcile change and cut costs while keeping flexibility.',
  'reengineering-migration': 'Techniques and experience to reengineer every module of an application, with a proficient team experienced across cloud, mobile and web-based platforms.',
  'software-qa-testing': 'A rigorous quality analysis structure for every project we undertake, with a solid QA programme that follows industry standards for testing.',
};

const WHAT_WE_DO = [
  ['landmark', 'e-Governance implementation', 'Custom applications designed around the requirements of government departments and the citizens they serve, delivered to fit budget, schedule and existing infrastructure.'],
  ['lightbulb', 'Consulting services', 'Management consulting focused on our clients’ most critical issues and opportunities: strategy, marketing, organisation, operations, technology, transformation and digital, across all industries.'],
  ['headset', 'Technical support & helpdesk', 'If a problem can’t be resolved with the resources in the knowledge base, our technical support and helpdesk consultants are available for real-time support.'],
];

export default {
  path: 'services.html',
  title: 'Services',
  description: 'Software solutions and services from IT Serve Global: custom software, mobile apps, outsourced product development, maintenance, reengineering and migration, and QA and testing.',
  trail,
  image: 'svc-overview',
  body: `
${heroSplit({
  trail,
  dark: true,
  label: 'Services',
  title: 'Software solutions and services, <span class="grad-text">end to end.</span>',
  lede: 'Committed to quality and innovation, ITSG works alongside its clients to help them reach the performance they expect. Our professionals use leading-edge technologies and tools to identify new opportunities and drive business process improvements.',
  img: 'svc-overview',
  tag: `${icon('layers')} 6 service lines`,
  actions: btn('#service-list', 'Browse services') + btn('contact-us.php', 'Discuss a project', 'ghost-light', ''),
})}

<section class="section" id="service-list" aria-labelledby="list-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">What we offer</p><h2 id="list-title">Six service lines, one lifecycle</h2></div><p>Build new applications, keep them running, modernise what you already have, and assure quality at every release.</p></div>
    <ol class="svc-index">
      ${SERVICES.map((s, i) => `<li class="svc-row" data-reveal>
        <span class="svc-row__n">0${i + 1}</span>
        <div><span class="svc-row__phase">${s.phase}</span><h2><a href="${s.href}">${s.title}</a></h2></div>
        <div class="svc-row__text"><p>${DETAIL[s.slug]}</p><a class="link" href="${s.href}">Read more<span class="sr-only"> about ${s.title}</span> ${icon('arrow-right')}</a></div>
        ${media(s.img, { sizes: '(max-width: 640px) 100vw, 220px' })}
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="section dark" aria-labelledby="wwd-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container" style="position:relative">
    <div class="head" data-reveal><div><p class="label">What we do</p><h2 id="wwd-title">Implementation, consulting and support</h2></div><p>Beyond the six service lines, our teams implement eGovernance programmes, advise on critical decisions and support users in real time.</p></div>
    <ul class="grid grid--3">
      ${WHAT_WE_DO.map(([ic, t, d], i) => `<li class="card" data-reveal style="--d:${i * 80}ms"><span class="card__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--tight" aria-labelledby="method-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Ways of working</p><h2 id="method-title">The methodology that fits the work</h2></div>
    <div data-reveal>
      <p class="lede">Our engineering teams are proficient in several software development methodologies, and choose the one that suits each engagement.</p>
      <ul class="chips" style="margin-top:1.5rem"><li>Agile</li><li>SCRUM</li><li>RUP</li><li>Extreme Programming</li><li>Waterfall</li><li>Co-development</li></ul>
    </div>
  </div>
</section>
`,
};
