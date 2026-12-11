import { icon } from '../lib/icons.mjs';
import { heroSplit, btn } from '../lib/blocks.mjs';
import { SITE } from '../data.mjs';

const trail = [{ name: 'About Us', href: 'about-us.html' }, { name: 'Careers', href: 'careers.html' }];

const LIFE = [
  ['lightbulb', 'Co-create innovative solutions', 'An exciting, challenging and complementary environment where bright employees co-create, support and deliver.'],
  ['rocket', 'A fast-paced atmosphere', 'Work that moves quickly, in an atmosphere of fun, enjoyment and motivation.'],
  ['coins', 'Competitive packages', 'Designed to attract and reward the most skilled professionals in the industry.'],
  ['sparkle', 'Skilled people', 'Colleagues who generate excellent results in technology, together.'],
];

export default {
  path: 'careers.html',
  title: 'Careers',
  description: 'Careers at IT Serve Global, Hyderabad: join skilled people generating excellent results in technology, with competitive packages and a fast-paced, motivating environment.',
  trail,
  image: 'careers',
  body: `
${heroSplit({
  trail,
  dark: true,
  label: 'Careers',
  title: 'Do the best work of your <span class="grad-text">career</span>, together.',
  lede: 'Life at IT Serve Global is about skilled people generating excellent results in technology. We bring bright people together in an environment where they can co-create, support and deliver innovative solutions.',
  img: 'careers',
  tag: `${icon('map-pin')} Gachibowli, Hyderabad`,
  actions: `<a class="btn btn--signal" href="mailto:${SITE.emailInfo}?subject=${encodeURIComponent('Careers at IT Serve Global')}">${icon('mail')} Email your CV</a>${btn('#life', 'Life at ITSG', 'ghost-light', 'arrow-right')}`,
})}

<section class="section" id="life" aria-labelledby="life-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Life at IT Serve Global</p><h2 id="life-title">An environment built for bright people</h2></div><p>We maintain an exciting, challenging and complementary environment, all in a fast-paced atmosphere of fun, enjoyment and motivation.</p></div>
    <ol class="grid grid--4">
      ${LIFE.map(([ic, t, d], i) => `<li class="card" data-reveal style="--d:${i * 80}ms"><span class="card__num">0${i + 1}</span><span class="card__icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section--tight" aria-labelledby="apply-title">
  <div class="container">
    <div class="cta-band" data-reveal>
      <div>
        <p class="label">Join Team ITSG</p>
        <h2 id="apply-title">Want to be one of our next employees?</h2>
        <p>Reach out to us today. Send your CV and a short note about the work you’d like to do to <strong>${SITE.emailInfo}</strong>, or get in touch through our contact page.</p>
      </div>
      <div class="btn-row">
        <a class="btn" href="mailto:${SITE.emailInfo}?subject=${encodeURIComponent('Careers at IT Serve Global')}">${icon('mail')} ${SITE.emailInfo}</a>
        <a class="btn btn--ghost" href="contact-us.php">Contact Us ${icon('arrow-right')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="explore-title">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">More about ITSG</p><h2 id="explore-title">Get to know us</h2></div></div>
    <ul class="grid grid--3">
      <li data-reveal><a class="card card--link" href="about-us.html"><span class="card__icon">${icon('compass')}</span><h3>About ITSG</h3><p>Who we are, what we build and our commitment to clients.</p><span class="link">Read more ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:80ms"><a class="card card--link" href="teamITSG.html"><span class="card__icon">${icon('users')}</span><h3>Team ITSG</h3><p>A closely knit core team with proven experience in the IT field.</p><span class="link">Meet the team ${icon('arrow-right')}</span></a></li>
      <li data-reveal style="--d:160ms"><a class="card card--link" href="services.html"><span class="card__icon">${icon('layers')}</span><h3>What we work on</h3><p>Six service lines across the application lifecycle.</p><span class="link">See services ${icon('arrow-right')}</span></a></li>
    </ul>
  </div>
</section>
`,
};
