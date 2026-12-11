import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('software-maintenance-services');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

const OPS = [
  ['Software application performance', 'We track software products for availability, usability, enforcement and capability on a 24x7 basis. Our service desk handles incident management: recording, issue analysis, capture, escalation and resolution.', ['Availability', 'Usability', 'Capability', 'Incident management']],
  ['Guidance for an accurate product', 'Precise analysis and interpretation of every incident, together with problem management: root-cause analysis, trend analysis, identifying common errors and fixing bugs.', ['Root-cause analysis', 'Trend analysis', 'Bug fixing']],
  ['Delivering and support', 'Test environments and release activities: release regulation, releases at critical times, build and code deployment, release schedule management and software configuration management.', ['Release management', 'Build & deploy', 'Configuration management']],
];

export default {
  path: s.href,
  title: s.title,
  description: 'Software maintenance services by IT Serve Global: 24x7 application tracking, incident and problem management, root-cause analysis and release support that keep applications delivering value.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  dark: true,
  label: `${s.phase} · Service 04`,
  title: 'Get the maximum from every <span class="grad-text">application.</span>',
  lede: 'Our maintenance services help clients reconcile change and cut costs while keeping flexibility. Maintenance is not just correcting software; it is the ongoing modification of a product to keep it delivering value.',
  img: s.img,
  tag: `${icon('activity')} 24x7 tracking`,
  actions: btn('contact-us.php', 'Talk to our support team') + btn('#services-desk', 'What we manage', 'ghost-light', ''),
})}

<section class="section" id="services-desk" aria-labelledby="ops-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Application management</p><h2 id="ops-title">Our key application management services</h2></div><p>A universal delivery model for complete software lifecycle services: inspect, manage, improve and deliver business value from your products.</p></div>
    <div class="console dark" data-reveal>
      <div class="console__bar" aria-hidden="true"><i></i><i></i><i></i>itsg · service desk<span>24x7</span></div>
      <ol>
        ${OPS.map(([t, d, tags], i) => `<li class="console__row"><span class="console__n">0${i + 1}</span><div><h3>${t}</h3><ul class="chips">${tags.map((x) => `<li>${x}</li>`).join('')}</ul></div><p>${d}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="crit-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Mission-critical</p><h2 id="crit-title">For software that has to keep running</h2></div>
    <div data-reveal>
      <p class="lede">IT Serve Global maintains mission-critical software applications for government and public-sector organisations in India.</p>
      <p style="margin-top:1.5rem"><a class="link" href="clients.html">See our clients ${icon('arrow-right')}</a></p>
    </div>
  </div>
</section>

${relatedServices(s.href)}
`,
};
