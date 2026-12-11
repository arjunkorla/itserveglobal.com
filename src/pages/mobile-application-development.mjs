import { icon } from '../lib/icons.mjs';
import { heroSplit, relatedServices, svc, btn } from '../lib/blocks.mjs';

const s = svc('mobile-application-development');
const trail = [{ name: 'Services', href: 'services.html' }, { name: s.title, href: s.href }];

export default {
  path: s.href,
  title: s.title,
  description: 'Enterprise mobile application development by IT Serve Global: compelling, user-friendly apps for iOS, Android and Windows that raise productivity and customer engagement.',
  trail,
  image: s.img,
  service: s,
  body: `
${heroSplit({
  trail,
  dark: true,
  label: `${s.phase} · Service 02`,
  title: 'Empowering businesses to go <span class="grad-text">mobile.</span>',
  lede: 'ITSG develops compelling, user-friendly enterprise mobile applications optimised for all major platforms, for business-to-business and business-to-consumer communication.',
  img: s.img,
  tag: `${icon(s.icon)} iOS · Android · Windows`,
  actions: btn('contact-us.php', 'Plan your app') + btn('#platforms', 'Platforms', 'ghost-light', ''),
})}

<section class="section" aria-labelledby="why-title">
  <div class="container two-col">
    <div data-reveal><p class="label">Why mobile</p><h2 id="why-title">Mobile has touched every facet of life</h2></div>
    <div class="prose" data-reveal>
      <p class="big">From governments to private and public enterprises, and from the old to the young, mobile apps have become a powerful tool for business-to-business and business-to-consumer communication.</p>
      <p>Today, a company that doesn’t adopt mobile technologies is taking an avoidable risk in a highly competitive business environment. Our understanding of mobile technologies makes IT Serve Global a strong development partner for your mobile requirements.</p>
    </div>
  </div>
</section>

<section class="section section--tight paper-2" aria-labelledby="value-title">
  <div class="container">
    <h2 id="value-title" class="sr-only">How mobile apps create value</h2>
    <div class="duo">
      <article class="duo__item" data-reveal>
        <span class="big-n" aria-hidden="true">01</span>
        <h3>Productivity in the mobile era</h3>
        <p>Mobile applications have changed the way people work and raised the bar on productivity. Today’s workforce can serve around the clock, with global access and fast responses to the demands of their roles.</p>
        <p>We identify the productivity opportunities in enterprise-level applications and build suitable solutions, improving sales and communication and, ultimately, return on investment.</p>
      </article>
      <article class="duo__item" data-reveal style="--d:100ms">
        <span class="big-n" aria-hidden="true">02</span>
        <h3>Customer engagement</h3>
        <p>Customer engagement is much more than keeping contact details and sales records. “Engagement” signifies a commitment to do more.</p>
        <p>We know how engagement in the mobile era can fuel business growth: offering goods and services at the best prices in a personalised, always-available environment.</p>
      </article>
    </div>
  </div>
</section>

<section class="section dark" id="platforms" aria-labelledby="plat-title">
  <div class="gridlines" aria-hidden="true"></div>
  <div class="container" style="position:relative">
    <div class="head" data-reveal><div><p class="label">Platforms</p><h2 id="plat-title">Designed, built and deployed across platforms</h2></div><p>Our experienced mobile team delivers on iOS, Android and Windows, the operating systems people find most convenient to use.</p></div>
    <ul class="platforms">
      <li class="device" data-reveal><span class="device__frame" aria-hidden="true"><span>iOS</span></span><h3>iOS</h3><p>Enterprise apps for iPhone and iPad users.</p></li>
      <li class="device" data-reveal style="--d:80ms"><span class="device__frame" aria-hidden="true"><span>A</span></span><h3>Android</h3><p>Apps for the widest range of devices.</p></li>
      <li class="device" data-reveal style="--d:160ms"><span class="device__frame" aria-hidden="true"><span>W</span></span><h3>Windows</h3><p>Applications for Windows environments.</p></li>
    </ul>
  </div>
</section>

${relatedServices(s.href)}
`,
};
