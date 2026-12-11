import { icon } from '../lib/icons.mjs';
import { heroSplit, btn } from '../lib/blocks.mjs';
import { media } from '../lib/layout.mjs';
import { INDUSTRIES } from '../data.mjs';

const trail = [{ name: 'Industry', href: 'industry.html' }];
const by = Object.fromEntries(INDUSTRIES.map((i) => [i.id, i]));

// Each industry has its own accent ("tone") and layout variant.
const SECTIONS = [
  { id: 'egovernance', tone: 'egov', variant: '', apps: ['Citizen services', 'Transparency', 'Public-service delivery'],
    text: ['One of our core competences is custom software for the smooth delivery of eGovernance.', 'Electronic governance is not just the automation of tasks. It is about making sure government advances with the people of its region in terms of technology, and operates with complete transparency.'] },
  { id: 'automobiles', tone: 'auto', variant: 'ind--band ind--flip', apps: ['ERP', 'Product management', 'CRM', 'Supply chain management (SCM)'],
    text: ['Serving automotive clients and keeping up with their constant requirements takes a flexible IT infrastructure.', 'Companies need integrated applications that are easy to set up, simple to use and straightforward to integrate with other systems. We provide ERPs covering finance, product management, CRM, supply chain management and more.'] },
  { id: 'healthcare', tone: 'health', variant: '', apps: ['Practice management', 'Computerised health records', 'Imaging applications', 'Order entry'],
    text: ['We have been designing and publishing software applications for hospitals, medical practitioners and others.', 'Demand is driven by the growth of healthcare organisations, government regulations that mandate current technology, and patients’ expectations of better health services. Our healthcare management applications include practice management, computerised health records, imaging, order entry and more.'] },
  { id: 'infrastructure', tone: 'infra', variant: 'ind--wide', apps: ['Technology infrastructure management', 'Visibility', 'Security', 'Operational cost'],
    text: ['Whether you are a start-up or an established company building, or redeploying, your technology infrastructure management, our team can help.', 'We interpret your business, align business and technology objectives, provide complete visibility of technology implementation, secure the technology infrastructure, and reduce operational costs while increasing production.'] },
  { id: 'mining', tone: 'mining', variant: 'ind--band', apps: ['Mine planning & design', 'Engineering data', 'Laser scanning', 'UAVs', 'Reality modelling', 'Asset maintenance'],
    text: ['Mining needs constant infrastructure advancement to extract the intended mineral or ore.', 'Our applications support planning and engineering while helping you create and control accurate digital data for the mine and its supporting infrastructure. Technologies such as laser scanning, UAVs and reality modelling improve production alongside integrated mine planning and design, and safety-centred maintenance of fixed and mobile assets helps your operation perform.'] },
  { id: 'power-generation-transmission', tone: 'power', variant: 'ind--flip', apps: ['Design & conception', 'Multi-discipline engineering', 'Engineering content', 'Lifecycle management'],
    text: ['As the owner-operator of power generation facilities, your plants and their supporting infrastructure are critical to your success.', 'Our application solutions stretch across the entire lifecycle, from design and conception to everyday operations, supporting multi-discipline engineering teams (including contractors), the administration of all engineering content, and lifecycle management of your power generation infrastructure.'] },
];

export default {
  path: 'industry.html',
  title: 'Industry',
  description: 'Industries served by IT Serve Global: eGovernance, automobiles, healthcare, infrastructure, mining, and power generation and transmission.',
  trail,
  image: 'industry-hero',
  body: `
${heroSplit({
  trail,
  dark: true,
  label: 'Industry',
  title: 'Software for the world’s <span class="grad-text">essentials.</span>',
  lede: 'We support the companies accountable for creating and managing the world’s essentials, from eGovernance to power generation, and infrastructure to mining.',
  img: 'industry-hero',
  tag: `${icon('globe')} 6 industries`,
  actions: btn('#egovernance', 'Start with eGovernance', 'signal', 'arrow-right'),
})}

<section class="section" aria-label="Industries">
  <div class="container ind-layout">
    <nav class="ind-index" aria-label="On this page" data-scrollspy>
      <h2>On this page</h2>
      <ol>${SECTIONS.map((sec, i) => `<li><a href="#${sec.id}"><span>0${i + 1}</span>${by[sec.id].title}</a></li>`).join('')}</ol>
    </nav>
    <div>
      ${SECTIONS.map((sec, i) => {
        const ind = by[sec.id];
        const body = sec.variant.includes('ind--wide')
          ? `${media(ind.img, { sizes: '(max-width: 960px) 100vw, 70vw' })}<div class="ind__cols"><div><p class="lede">${sec.text[0]}</p><p>${sec.text[1]}</p></div><div class="ind__apps"><h3>Focus areas</h3><ul class="chips">${sec.apps.map((a) => `<li>${a}</li>`).join('')}</ul></div></div>`
          : `<div><p class="lede">${sec.text[0]}</p><p>${sec.text[1]}</p><div class="ind__apps"><h3>${sec.id === 'egovernance' ? 'Focus areas' : 'Applications'}</h3><ul class="chips">${sec.apps.map((a) => `<li>${a}</li>`).join('')}</ul></div></div>${media(ind.img, { sizes: '(max-width: 860px) 100vw, 34vw' })}`;
        return `<article class="ind ${sec.variant}" id="${sec.id}" data-tone="${sec.tone}" aria-labelledby="${sec.id}-title">
          <div class="ind__head" data-reveal><span class="ind__badge">${icon(ind.icon)}</span><div><span class="ind__n">Industry 0${i + 1}</span><h2 id="${sec.id}-title">${ind.title}</h2></div></div>
          <div class="ind__body" data-reveal>${body}</div>
        </article>`;
      }).join('')}
    </div>
  </div>
</section>
`,
};
