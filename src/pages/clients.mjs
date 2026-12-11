import { icon } from '../lib/icons.mjs';
import { heroType, btn } from '../lib/blocks.mjs';
import { CLIENTS } from '../data.mjs';

const trail = [{ name: 'Clients', href: 'clients.html' }];

export default {
  path: 'clients.html',
  title: 'Clients',
  description: 'Clients of IT Serve Global: Andhra Pradesh Technology Services (APTS), eSeva, MeeSeva Andhra Pradesh, MeeSeva Telangana and NISG.',
  trail,
  image: 'ind-egovernance',
  body: `
${heroType({
  trail,
  dark: true,
  label: 'Clients',
  title: 'Serving the <span class="grad-text">public sector.</span>',
  lede: 'Government and public-sector organisations that IT Serve Global has served, from state technology services to citizen-service programmes.',
  aside: btn('industry.html#egovernance', 'Our eGovernance work', 'ghost-light'),
})}

<section class="section" aria-labelledby="list-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Client list</p><h2 id="list-title">Organisations we have served</h2></div><p>Each link opens the organisation’s own website in a new tab.</p></div>
    <ol class="client-list">
      ${CLIENTS.map((c, i) => `<li><a class="client-item" href="${c.url}" target="_blank" rel="noopener noreferrer" data-reveal>
        <span class="client-item__n">0${i + 1}</span>
        <span class="client-item__name">${c.full}${c.full !== c.name ? `<small>${c.name}</small>` : ''}</span>
        <span class="client-item__sector">${c.sector}</span>
        <span class="client-item__url">${c.label} ${icon('arrow-up-right')}<span class="sr-only"> (opens in a new tab)</span></span>
      </a></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="next-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Public-sector software</p><h2 id="next-title">Applications citizens depend on</h2></div>
    <div data-reveal>
      <p class="lede">eGovernance is one of our core competences: custom software that helps governments deliver services to citizens smoothly and transparently.</p>
      <div class="btn-row" style="margin-top:1.5rem">${btn('software-maintenance-services.html', 'Maintenance services', 'ink')}${btn('contact-us.php', 'Contact Us', 'ghost', '')}</div>
    </div>
  </div>
</section>
`,
};
