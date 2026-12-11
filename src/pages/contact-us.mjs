import { icon } from '../lib/icons.mjs';
import { crumbs, ext } from '../lib/layout.mjs';
import { SITE } from '../data.mjs';

const trail = [{ name: 'Contact Us', href: 'contact-us.php' }];
const php = (code) => `<?php ${code} ?>`;

const field = (name, label, input, extra = '') => `<div class="${php(`echo itsg_field_class('${name}', $itsg_errors, '${extra}');`)}">
          <label for="${name}">${label} <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
          ${input}
          <p class="field-error" id="${name}-error">${php(`echo itsg_field_error('${name}', $itsg_errors);`)}</p>
        </div>`;
const aria = (name) => `aria-describedby="${name}-error" aria-invalid="${php(`echo itsg_invalid('${name}', $itsg_errors);`)}"`;

export default {
  path: 'contact-us.php',
  title: 'Contact Us',
  description: 'Contact IT Serve Global in Gachibowli, Hyderabad: call +91 40-39999700, email info@itserveglobal.com or support@itserveglobal.com, or send a message online.',
  trail,
  image: 'hero-connect',
  schemaType: 'ContactPage',
  phpPrelude: 'contact-prelude.php',
  footerCta: false,
  body: `
<section class="page-hero page-hero--type">
  <div class="container">
    ${crumbs(trail)}
    <p class="label">Contact Us</p>
    <h1>Let’s <span class="mark">talk.</span></h1>
    <div class="page-hero__foot"><p class="lede">Reach IT Serve Global by phone or email, or send us a message using the form below. Tell us about the application you want to build, run or modernise.</p>
    <div class="btn-row"><a class="btn btn--signal" href="tel:${SITE.phoneTel}">${icon('phone')} ${SITE.phone}</a><a class="btn btn--ghost" href="mailto:${SITE.emailInfo}">${icon('mail')} ${SITE.emailInfo}</a></div></div>
  </div>
</section>

<section class="section section--tight" aria-label="Contact form and details" style="padding-top:0">
  <div class="container contact-grid">
    <div class="form-card" id="contact-form">
      <h2>Send us a message</h2>
      <p class="form-note">All fields are required. We use your details only to reply to your enquiry.</p>
${php(`if ($itsg_status === 'sent'): `)}
      <div class="alert alert--success" role="status">${icon('check-circle')}<p>Thank you. Your message has been sent to IT Serve Global.</p></div>
${php(`elseif ($itsg_status === 'error'): `)}
      <div class="alert alert--error" role="alert">${icon('alert-circle')}<p>Sorry, your message could not be sent. Please email <a href="mailto:${SITE.emailSupport}">${SITE.emailSupport}</a> or call <a href="tel:${SITE.phoneTel}">${SITE.phone}</a>.</p></div>
${php(`endif; `)}
${php(`if (isset($itsg_errors['form'])): `)}
      <div class="alert alert--error" role="alert">${icon('alert-circle')}<p>${php(`echo itsg_e($itsg_errors['form']);`)}</p></div>
${php(`elseif ($itsg_errors): `)}
      <div class="alert alert--error" role="alert">${icon('alert-circle')}<p>Please correct the highlighted fields and try again.</p></div>
${php(`endif; `)}
      <div class="alert alert--error" role="alert" data-form-summary hidden>${icon('alert-circle')}<span></span></div>
      <form method="post" action="contact-us.php#contact-form" data-validate novalidate>
        <input type="hidden" name="csrf" value="${php(`echo itsg_e($itsg_token);`)}">
        <input type="hidden" name="ts" value="${php(`echo time();`)}">
        <div class="hp-field" aria-hidden="true"><label for="website">Leave this field empty</label><input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></div>
        <div class="form-grid">
        ${field('name', 'Your name', `<input type="text" id="name" name="name" data-label="Name" autocomplete="name" required maxlength="100" ${aria('name')} value="${php(`echo itsg_e($itsg_old['name']);`)}">`)}
        ${field('email', 'Email', `<input type="email" id="email" name="email" data-label="Email address" autocomplete="email" inputmode="email" required maxlength="254" ${aria('email')} value="${php(`echo itsg_e($itsg_old['email']);`)}">`)}
        ${field('message', 'Your message', `<textarea id="message" name="message" data-label="Message" rows="7" required maxlength="5000" ${aria('message')}>${php(`echo itsg_e($itsg_old['message']);`)}</textarea>`, 'field--full')}
        </div>
        <div class="form-actions">
          <button class="btn btn--signal" type="submit" name="submit">Send message ${icon('arrow-right')}</button>
          <small>Or email <a href="mailto:${SITE.emailInfo}">${SITE.emailInfo}</a></small>
        </div>
      </form>
    </div>

    <aside class="reach" aria-labelledby="reach-title">
      <h2 id="reach-title" class="sr-only">IT Serve Global Pvt. Ltd. contact details</h2>
      <div class="reach-card">${icon('map-pin')}<div><h3>Office</h3><address><strong style="color:var(--on-dark)">${SITE.legalName}</strong><br>${SITE.address.lines.join('<br>')}</address></div></div>
      <div class="reach-card">${icon('phone')}<div><h3>Phone</h3><a href="tel:${SITE.phoneTel}">${SITE.phone}</a></div></div>
      <div class="reach-card">${icon('mail')}<div><h3>Email</h3><ul><li><a href="mailto:${SITE.emailInfo}">${SITE.emailInfo}</a></li><li><a href="mailto:${SITE.emailSupport}">${SITE.emailSupport}</a></li></ul></div></div>
      <div class="reach-card">${icon('globe')}<div><h3>Website</h3><a href="${SITE.url}">www.itserveglobal.com</a></div></div>
    </aside>
  </div>
</section>

<section class="section section--tight" aria-labelledby="map-title" style="padding-top:0">
  <div class="container">
    <div class="head" data-reveal><div><p class="label">Location</p><h2 id="map-title">Find us in Gachibowli, Hyderabad</h2></div><p>${ext(SITE.mapLink, `Open in Google Maps ${icon('arrow-up-right')}`, 'link')}</p></div>
    <div class="map">
      <div class="map__facade">
        <div class="gridlines" aria-hidden="true"></div>
        <span class="map__pin">${icon('map-pin')}</span>
        <address>${SITE.address.lines.join(', ')}</address>
        <div class="btn-row"><button class="btn btn--light" type="button" data-map-src="${SITE.mapEmbed}">Show interactive map</button></div>
        <p>Loading the map connects to Google Maps.</p>
      </div>
    </div>
  </div>
</section>
`,
};
