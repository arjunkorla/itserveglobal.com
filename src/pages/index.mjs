import { icon } from '../lib/icons.mjs';
import { media, pic, ext } from '../lib/layout.mjs';
import { SITE, CLAIMS, SERVICES, INDUSTRIES, CLIENTS } from '../data.mjs';

const POINTS = {
  'custom-software-development': ['Everything from small standalone applications to client-server data systems', 'Shaped around your needs, budget, schedule and existing infrastructure', 'Planning through to deployment and maintenance'],
  'mobile-application-development': ['Enterprise apps for iOS, Android and Windows', 'Designed for workforce productivity and customer engagement', 'Cross-platform design, build and deployment'],
  'outsourced-product-development': ['Complete products, or the segments you need', 'For start-ups, mid-size and established ISVs', 'Agile, SCRUM, RUP, XP, Waterfall or co-development'],
  'software-maintenance-services': ['24x7 tracking of availability, usability and capability', 'Incident recording, analysis, escalation and resolution', 'Root-cause analysis, bug fixing and release management'],
  'reengineering-migration': ['Reengineer every module of an application', 'Move to cloud, mobile and web-based platforms', 'A tool-based approach that lowers the cost of migration'],
  'software-qa-testing': ['Test strategy and case management', 'Personalised test design, models and planning', 'Regular reporting and proactive communication'],
};

const SLIDES = [
  { phase: 'Build', img: 'hero-build', title: 'Software shaped around your business', text: 'Custom applications, enterprise mobile apps and outsourced product development, engineered to fit the way you already work.', links: ['custom-software-development', 'mobile-application-development', 'outsourced-product-development'] },
  { phase: 'Run', img: 'hero-run', title: 'Keep critical applications available', text: 'Round-the-clock application tracking, incident and problem management, and controlled releases after go-live.', links: ['software-maintenance-services'] },
  { phase: 'Modernise', img: 'hero-connect', title: 'Move legacy applications forward', text: 'Reengineer ageing modules, migrate them to cloud, mobile and web platforms, and prove every release with structured QA.', links: ['reengineering-migration', 'software-qa-testing'] },
];
const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

const STEPS = [
  ['target', 'Planning', 'Understand the requirement, budget, schedule and the infrastructure already in place.'],
  ['cpu', 'Selection of technology', 'Choose the technology that best fits the business idea and product requirements.'],
  ['layout', 'GUI design', 'Design interfaces that are simple to use for the people who rely on them every day.'],
  ['terminal', 'System implementation', 'Build the application and integrate it with the systems around it.'],
  ['flask', 'Testing', 'Verify every release against a structured quality assurance programme.'],
  ['rocket', 'Deployment', 'Manage builds, code deployment and release schedules into production.'],
  ['wrench', 'Maintenance', 'Track, support and improve the application long after go-live.'],
];

const PHASES = [
  ['Build', 'Create new applications and products.'],
  ['Run', 'Keep them available and supported.'],
  ['Modernise', 'Move legacy systems to new platforms.'],
  ['Assure', 'Prove quality at every release.'],
];

const marqueeItems = [...SERVICES.map((s) => s.title), ...INDUSTRIES.map((i) => i.title)];

const whyItems = [
  ['clock', 'Over a decade of experience', 'Across verticals such as eGovernance, eProcurement, human resources and financial services.'],
  ...(CLAIMS.isoCertification ? [['shield', CLAIMS.isoLabel, 'Information security management certified to ISO/IEC 27001.']] : []),
  ['route', 'A complete development process', 'Planning, technology selection, GUI design, implementation, testing, deployment and maintenance.'],
  ['layers', 'Proven methodologies', 'Our engineers work in Agile, SCRUM, RUP, Extreme Programming, Waterfall and co-development.'],
  ['activity', '24x7 application tracking', 'Software monitored for availability, usability, enforcement and capability around the clock.'],
  ['check-circle', 'Rigorous quality assurance', 'A solid QA programme, following industry standards, for the testing of every project.'],
  ['landmark', 'eGovernance at our core', 'Custom software for the smooth, transparent delivery of public services.'],
];

const WHAT_WE_DO = [
  ['landmark', 'e-Governance implementation', 'Custom applications designed around the requirements of government departments and their citizens, delivered to fit budget, schedule and existing infrastructure.'],
  ['lightbulb', 'Consulting services', 'Consulting on our clients’ most critical issues and opportunities: strategy, organisation, operations, technology and digital transformation.'],
  ['headset', 'Technical support & helpdesk', 'When the knowledge base doesn’t solve a problem, our technical support and helpdesk consultants are available for real-time support.'],
];

export default {
  path: 'index.html',
  title: 'IT Serve Global | Software Development, Maintenance & QA Services, Hyderabad',
  description: 'IT Serve Global builds, runs and modernises business-critical software: custom and mobile application development, maintenance, reengineering, migration and QA for eGovernance and enterprise clients.',
  image: 'hero-build',
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="glow glow--signal" aria-hidden="true"></div>
  <div class="glow glow--volt" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__copy">
      <p class="label">Software services · Hyderabad, India</p>
      <h1 id="hero-title">We build, run and modernise <span class="grad-text">business&#8209;critical</span> software.</h1>
      <p class="hero__lede">IT Serve Global develops custom and mobile applications, keeps them running with 24x7 application tracking, and re-engineers ageing systems for cloud, mobile and web, for public-sector and enterprise clients.</p>
      <div class="btn-row"><a class="btn btn--signal" href="services.html">Explore our services ${icon('arrow-right')}</a><a class="btn btn--ghost-light" href="contact-us.php">Contact Us</a></div>
      <ul class="hero__meta"><li>Over a decade of experience</li><li>eGovernance focus</li><li>24x7 application tracking</li></ul>
    </div>

    <div class="slider" data-slider>
      <div class="slider__viewport" aria-roledescription="carousel" aria-label="What we do">
        ${SLIDES.map((s, i) => `<div class="slide${i === 0 ? ' is-active' : ''}" id="slide-${i}" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}: ${s.phase}"${i ? ' aria-hidden="true" inert' : ''}>
          ${media(s.img, { tone: false, eager: i === 0, sizes: '(max-width: 960px) 100vw, 44vw', alt: '' })}
          <div class="slide__card">
            <span class="slide__phase">${icon(['code', 'activity', 'refresh'][i])} ${s.phase}</span>
            <h2 class="slide__title">${s.title}</h2>
            <p class="slide__text">${s.text}</p>
            <p class="slide__links">${s.links.map((l) => `<a href="${bySlug[l].href}">${bySlug[l].title}</a>`).join('')}</p>
          </div>
        </div>`).join('')}
      </div>
      <div class="slider__controls">
        <div class="slider__tabs" role="tablist" aria-label="Choose a slide">
          ${SLIDES.map((s, i) => `<button class="slider__tab" type="button" role="tab" id="slide-tab-${i}" aria-controls="slide-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>0${i + 1} ${s.phase}</button>`).join('')}
        </div>
        <button class="slider__toggle" type="button" aria-pressed="false" aria-label="Pause slideshow">${icon('pause')}${icon('play')}</button>
      </div>
    </div>
  </div>
  <div class="marquee">
    <div class="marquee__track"><span>${marqueeItems.join('</span><span>')}</span><span aria-hidden="true">${marqueeItems.join('</span><span aria-hidden="true">')}</span></div>
  </div>
</section>

<section class="section" aria-labelledby="who-title">
  <div class="container statement">
    <div data-reveal>
      <p class="label">01 — Who we are</p>
      <h2 id="who-title" class="sr-only">Welcome to IT Serve Global</h2>
    </div>
    <p class="statement__text" data-reveal>IT Serve Global is a software company for the organisations that create and manage the world’s essentials. <span class="dim">For over a decade we have delivered solutions and managed applications in eGovernance, eProcurement, human resources and financial services, helping clients save time and money.</span></p>
    <div class="statement__foot" data-reveal>
      <ul class="chips" aria-label="Industry verticals"><li>eGovernance</li><li>eProcurement</li><li>Human Resources</li><li>Financial Services</li></ul>
      <a class="link" href="about-us.html">Read more about ITSG ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<section class="section dark" aria-labelledby="svc-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container" style="position:relative">
    <div class="head" data-reveal>
      <div><p class="label">02 — Services</p><h2 id="svc-title">Six ways we put software to work</h2></div>
      <p>Application development and outsourcing, maintenance and support, migration and upgrade, and QA and testing: one partner across the application lifecycle.</p>
    </div>
    <div class="explorer" data-tabs data-reveal>
      <div class="explorer__tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
        ${SERVICES.map((s, i) => `<button class="explorer__tab" type="button" role="tab" id="svc-tab-${i}" aria-controls="svc-panel-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}><span class="num">0${i + 1}</span>${s.title}${icon('arrow-right')}</button>`).join('')}
      </div>
      <div class="explorer__panels">
        ${SERVICES.map((s, i) => `<div class="panel" role="tabpanel" id="svc-panel-${i}" aria-labelledby="svc-tab-${i}" tabindex="0">
          ${media(s.img, { sizes: '(max-width: 1024px) 100vw, 34vw' })}
          <div class="panel__body">
            <span class="panel__phase">${s.phase}</span>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
            <ul>${POINTS[s.slug].map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
            <a class="btn btn--light" href="${s.href}">Explore ${s.short} ${icon('arrow-right')}</a>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="life-title">
  <div class="container">
    <div class="head" data-reveal>
      <div><p class="label">03 — How we deliver</p><h2 id="life-title">A complete development process, end to end</h2></div>
      <p>Our software development team pairs technical expertise with functional knowledge and a focus on results. Every engagement follows the same seven steps.</p>
    </div>
    <ol class="lifecycle" data-reveal>
      ${STEPS.map(([ic, t, d]) => `<li><span class="lifecycle__dot">${icon(ic)}</span><span class="lifecycle__n" aria-hidden="true"></span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
    <div class="phases" data-reveal>
      ${PHASES.map(([p, d]) => `<div class="phase"><p class="phase__name">${p}<span>.</span></p><p>${d}</p><ul>${SERVICES.filter((s) => s.phase === p).map((s) => `<li><a href="${s.href}">${s.title}</a></li>`).join('')}</ul></div>`).join('')}
    </div>
  </div>
</section>

<section class="section paper-2" aria-labelledby="ind-title">
  <div class="container carousel" data-carousel>
    <div class="head" data-reveal>
      <div><p class="label">04 — Industries</p><h2 id="ind-title">Software for the companies that run the world’s essentials</h2></div>
      <p>From healthcare to automobiles, eGovernance to power generation, and infrastructure to mining.</p>
    </div>
    <div class="carousel__bar">
      <a class="link" href="industry.html">Explore all industries ${icon('arrow-right')}</a>
      <div class="carousel__btns"><button class="icon-btn" type="button" data-prev aria-label="Previous industries">${icon('arrow-left')}</button><button class="icon-btn" type="button" data-next aria-label="Next industries">${icon('arrow-right')}</button></div>
    </div>
    <ul class="carousel__track" aria-label="Industries">
      ${INDUSTRIES.map((ind, i) => `<li><a class="ind-card" href="industry.html#${ind.id}">
        ${media(ind.img, { tone: false, sizes: '(max-width: 860px) 80vw, 30vw', alt: '' })}
        <span class="ind-card__top"><span class="ind-card__num">0${i + 1}</span><span class="ind-card__icon">${icon(ind.icon)}</span></span>
        <div class="ind-card__body"><h3>${ind.title}</h3><p>${ind.line}</p><span class="ind-card__more">Read more<span class="sr-only"> about ${ind.title}</span> ${icon('arrow-right')}</span></div>
      </a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section dark" aria-labelledby="pub-title">
  <div class="glow glow--volt" aria-hidden="true" style="right:-30vmax;bottom:-40vmax"></div>
  <div class="container spotlight" style="position:relative">
    <div data-reveal>
      <p class="label">05 — Public sector</p>
      <h2 id="pub-title">Built for citizen-facing services</h2>
      <p class="lede">eGovernance is one of our core competences: software that helps government advance with the people it serves, and operate with transparency. Our clients include state technology agencies and citizen-service programmes in Andhra Pradesh and Telangana.</p>
      <p><a class="btn btn--ghost-light" href="clients.html">Go to Clients ${icon('arrow-right')}</a></p>
    </div>
    <ul class="client-rows" data-reveal>
      ${CLIENTS.map((c, i) => `<li><a class="client-row" href="${c.url}" target="_blank" rel="noopener noreferrer"><span class="client-row__n">0${i + 1}</span><span class="client-row__name">${c.full}<small>${c.sector} · ${c.label}</small></span><span class="client-row__go">${icon('arrow-up-right')}</span><span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="why-title">
  <div class="container">
    <div class="head" data-reveal>
      <div><p class="label">06 — Why IT Serve Global</p><h2 id="why-title">Technical expertise, functional knowledge, result orientation</h2></div>
      <p>Our professionals use leading-edge technologies and tools to find new opportunities and drive business process improvements.</p>
    </div>
    <ul class="features" data-reveal>
      ${whyItems.map(([ic, t, d]) => `<li>${icon(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ul>
    <div class="grid grid--3" style="margin-top:clamp(3rem,6vw,5rem)">
      ${WHAT_WE_DO.map(([ic, t, d], i) => `<article class="card${i === 1 ? ' card--flat' : ''}" data-reveal style="--d:${i * 90}ms"><span class="card__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="people-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">07 — People</p><h2 id="people-title">A closely knit core team</h2></div><p>Our core team brings proven experience in IT and exposure to diverse application environments, and we are always looking for skilled people to join them.</p></div>
    <div class="split-cards">
      <a class="photo-card" href="teamITSG.html" data-reveal>${media('team', { sizes: '(max-width: 760px) 100vw, 50vw' })}<div class="photo-card__body"><h3>Team ITSG</h3><p>Competence in niche application areas and enterprise-wide business processes, delivered with integrity.</p><span class="link">Meet the team ${icon('arrow-right')}</span></div></a>
      <a class="photo-card" href="careers.html" data-reveal style="--d:100ms">${media('careers', { sizes: '(max-width: 760px) 100vw, 50vw' })}<div class="photo-card__body"><h3>Careers</h3><p>An exciting, challenging environment where bright people co-create innovative solutions.</p><span class="link">Explore careers ${icon('arrow-right')}</span></div></a>
    </div>
  </div>
</section>
`,
};
