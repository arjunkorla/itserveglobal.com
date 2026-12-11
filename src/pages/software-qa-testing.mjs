import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('software-qa-testing');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

const STAGES = [
  ['Strategy', 'Case management & strategy', 'Our test management process speeds up a variety of testing activities by evaluating and integrating them, so goals are met on time. The strategy uses the best tools and skills from planning to delivery, leaving little or no backtracking when technology bottlenecks appear.'],
  ['Design', 'Design & approach', 'A personalised test management methodology creates a test design that reflects every client requirement. Its flexibility lets us align with timelines, quality and performance, while our experienced managers and testers take the fundamental steps that assure robustness and functional consistency.'],
  ['Planning', 'Models & planning', 'We help clients set goals, choose models and plan test activity with cost and time in mind. We also help engineering teams justify plans and models, specify requirements precisely and generate data sets that match business requirements.'],
  ['Communication', 'Team & communication', 'Effective conversation and coordination are central to our testing and QA services. Regular reporting and proactive communication keep clients briefed at each step, and feedback is acted on immediately, making the best use of resources.'],
];

export default {
  path: s.href,
  title: s.title,
  description: 'Software QA and testing by IT Serve Global: a rigorous quality structure with test strategy, personalised test design, planning and proactive reporting for every project.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  label: `${s.phase} · Service 06`,
  title: 'Quality you can <span class="mark">prove</span>, release after release.',
  lede: 'ITSG has a rigorous quality analysis structure for every project we undertake, and follows a solid QA programme built on industry standards for testing.',
  img: s.img,
  tag: `${icon(s.icon)} QA programme`,
  actions: btn('contact-us.php', 'Discuss your testing needs') + btn('#approach', 'Our approach', 'ghost', ''),
})}

<section class="section section--tight paper-2" aria-labelledby="why-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Why it matters</p><h2 id="why-title">Test management has never mattered more</h2></div>
    <div class="prose" data-reveal>
      <p class="big">Changing requirements and increasingly complex applications make efficient test management essential.</p>
      <p>It takes close coordination to connect team effort and client needs with the latest tools, especially when several applications are developed and delivered at once. We help choose the current tools and technology that produce the best results.</p>
    </div>
  </div>
</section>

<section class="section" id="approach" aria-labelledby="app-title">
  <div class="container two-col">
    <div class="sticky-intro" data-reveal>
      <p class="label">Our approach</p>
      <h2 id="app-title">Four stages of quality</h2>
      <p class="lede">From strategy to communication, each stage is planned around your timelines, cost and performance goals.</p>
      <p style="margin-top:1.5rem">${btn('contact-us.php', 'Start a QA engagement', 'ink')}</p>
    </div>
    <ol class="pipeline">
      ${STAGES.map(([tag, t, d]) => `<li data-reveal><span class="pipeline__dot" aria-hidden="true"></span><div class="pipeline__body"><span class="pipeline__tag">${tag}</span><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

${relatedServices(s.href)}
`,
};
