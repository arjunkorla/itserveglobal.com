/* IT Serve Global v2 — reveal, scrollspy, back-to-top, map facade, form validation */

/* ---------- Scroll reveal ---------- */
(function () {
  'use strict';
  var items = ITSG.$$('[data-reveal]');
  if (!items.length || !('IntersectionObserver' in window) || ITSG.reduce.matches) return;
  ITSG.root.classList.add('reveal-ready');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

/* ---------- Scrollspy for in-page indexes ---------- */
(function () {
  'use strict';
  var nav = ITSG.$('[data-scrollspy]');
  if (!nav || !('IntersectionObserver' in window)) return;
  var links = ITSG.$$('a[href^="#"]', nav);
  var map = {};
  links.forEach(function (a) { var s = document.getElementById(a.hash.slice(1)); if (s) map[s.id] = a; });
  function activate(id) {
    links.forEach(function (a) { var on = a === map[id]; a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    var a = map[id];
    var list = a && a.closest('ol');
    if (list && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: ITSG.reduce.matches ? 'auto' : 'smooth' });
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) activate(en.target.id); });
  }, { rootMargin: '-35% 0px -60% 0px' });
  Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
})();

/* ---------- Back to top ---------- */
(function () {
  'use strict';
  var btn = ITSG.$('.to-top');
  if (!btn) return;
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { btn.classList.toggle('is-visible', window.scrollY > 900); ticking = false; });
  }, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: ITSG.reduce.matches ? 'auto' : 'smooth' });
    var skip = ITSG.$('#main'); if (skip) skip.focus({ preventScroll: true });
  });
})();

/* ---------- Google Map facade: load the iframe only on request ---------- */
(function () {
  'use strict';
  ITSG.$$('[data-map-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.map');
      var f = document.createElement('iframe');
      f.src = btn.getAttribute('data-map-src');
      f.title = 'Map showing the IT Serve Global office in Gachibowli, Hyderabad';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      wrap.innerHTML = '';
      wrap.appendChild(f);
      f.focus();
    });
  });
})();

/* ---------- Contact form: progressive client-side validation ---------- */
(function () {
  'use strict';
  ITSG.$$('form[data-validate]').forEach(function (form) {
    var summary = ITSG.$('[data-form-summary]', form.parentNode);
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function check(el) {
      var v = el.value.trim(), msg = '';
      var label = el.getAttribute('data-label') || el.name;
      if (el.required && !v) msg = 'Please enter your ' + label.toLowerCase() + '.';
      else if (el.type === 'email' && v && !emailRe.test(v)) msg = 'Please enter a valid email address, for example name@example.com.';
      else if (el.maxLength > 0 && v.length > el.maxLength) msg = label + ' must be ' + el.maxLength + ' characters or fewer.';
      var field = el.closest('.field');
      var err = ITSG.$('.field-error', field);
      field.classList.toggle('has-error', !!msg);
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    }
    var inputs = ITSG.$$('input[required], textarea[required]', form);
    inputs.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value.trim() || el.getAttribute('aria-invalid') === 'true') check(el); });
      el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    });
    form.addEventListener('submit', function (e) {
      var bad = inputs.filter(function (el) { return !check(el); });
      if (bad.length) {
        e.preventDefault();
        if (summary) { summary.hidden = false; summary.querySelector('span').textContent = 'Please correct the ' + (bad.length === 1 ? 'highlighted field' : bad.length + ' highlighted fields') + ' and try again.'; }
        bad[0].focus();
        return;
      }
      var btn = ITSG.$('[type="submit"]', form);
      if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.classList.add('is-busy'); }
    });
  });
})();
