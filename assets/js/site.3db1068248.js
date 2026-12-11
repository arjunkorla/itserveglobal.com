var ITSG = (function () {
'use strict';
var root = document.documentElement;
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
return { root: root, reduce: reduce, $: $, $$: $$ };
})();
(function () {
'use strict';
var header = ITSG.$('.site-header');
if (!header) return;
var ticking = false;
function update() { header.classList.toggle('is-scrolled', window.scrollY > 8); ticking = false; }
window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
requestAnimationFrame(update);
})();
(function () {
'use strict';
var triggers = ITSG.$$('.nav-trigger[aria-controls]');
if (!triggers.length) return;
var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
var openTrigger = null;
var hoverTimer = null;
function panelOf(t) { return document.getElementById(t.getAttribute('aria-controls')); }
function close(t, restoreFocus) {
if (!t) return;
t.setAttribute('aria-expanded', 'false');
panelOf(t).classList.remove('is-open');
if (openTrigger === t) openTrigger = null;
if (restoreFocus) t.focus();
}
function open(t) {
if (openTrigger && openTrigger !== t) close(openTrigger);
t.setAttribute('aria-expanded', 'true');
panelOf(t).classList.add('is-open');
openTrigger = t;
}
triggers.forEach(function (t) {
var panel = panelOf(t);
var item = t.closest('.primary-nav__item');
t.addEventListener('click', function () {
if (t.getAttribute('aria-expanded') === 'true') close(t); else open(t);
});
t.addEventListener('keydown', function (e) {
if (e.key === 'ArrowDown') {
e.preventDefault(); open(t);
var first = panel.querySelector('a'); if (first) first.focus();
}
});
item.addEventListener('mouseenter', function () {
if (!finePointer.matches) return;
clearTimeout(hoverTimer);
hoverTimer = setTimeout(function () { open(t); }, openTrigger ? 0 : 120);
});
item.addEventListener('mouseleave', function () {
if (!finePointer.matches) return;
clearTimeout(hoverTimer);
hoverTimer = setTimeout(function () { close(t); }, 200);
});
panel.addEventListener('keydown', function (e) {
if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
var links = ITSG.$$('a', panel);
var i = links.indexOf(document.activeElement);
if (i < 0) return;
e.preventDefault(); e.stopPropagation();
var n = e.key === 'ArrowDown' ? Math.min(i + 1, links.length - 1) : i - 1;
if (n < 0) t.focus(); else links[n].focus();
});
});
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && openTrigger) close(openTrigger, true);
});
document.addEventListener('click', function (e) {
if (openTrigger && !e.target.closest('.primary-nav__item')) close(openTrigger);
});
document.addEventListener('focusin', function (e) {
if (openTrigger && !openTrigger.closest('.primary-nav__item').contains(e.target)) close(openTrigger);
});
})();
(function () {
'use strict';
var toggle = ITSG.$('.nav-toggle');
var drawer = document.getElementById('drawer');
if (!toggle || !drawer) return;
var main = ITSG.$('main');
var footer = ITSG.$('.site-footer');
var label = ITSG.$('.nav-toggle__label', toggle);
function setOpen(isOpen, restoreFocus) {
toggle.setAttribute('aria-expanded', String(isOpen));
if (label) label.textContent = isOpen ? 'Close' : 'Menu';
drawer.classList.toggle('is-open', isOpen);
drawer.toggleAttribute('inert', !isOpen);
document.body.classList.toggle('nav-open', isOpen);
[main, footer].forEach(function (el) { if (el) el.toggleAttribute('inert', isOpen); });
if (isOpen) { var f = drawer.querySelector('button, a'); if (f) f.focus(); }
else if (restoreFocus) toggle.focus();
}
drawer.setAttribute('inert', '');
toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
document.addEventListener('keydown', function (e) {
if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
});
document.addEventListener('focusin', function (e) {
if (toggle.getAttribute('aria-expanded') !== 'true') return;
if (!drawer.contains(e.target) && e.target !== toggle) toggle.focus();
});
drawer.addEventListener('click', function (e) {
var a = e.target.closest('a');
if (a && a.hash && a.pathname === location.pathname) setOpen(false);
});
window.matchMedia('(min-width: 1081px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
ITSG.$$('.drawer__sub', drawer).forEach(function (s) { s.hidden = true; });
ITSG.$$('.drawer__trigger', drawer).forEach(function (b) {
b.addEventListener('click', function () {
var exp = b.getAttribute('aria-expanded') === 'true';
b.setAttribute('aria-expanded', String(!exp));
document.getElementById(b.getAttribute('aria-controls')).hidden = exp;
});
});
})();
(function () {
'use strict';
ITSG.$$('[data-slider]').forEach(function (slider) {
var tabs = ITSG.$$('[role="tab"]', slider);
var slides = ITSG.$$('.slide', slider);
var toggle = ITSG.$('.slider__toggle', slider);
var DURATION = 7000;
var index = 0, timer = null;
var userPaused = ITSG.reduce.matches; // never auto-play when reduced motion is requested
var hoverPaused = false;
slider.style.setProperty('--slide-ms', DURATION + 'ms');
function show(i, focus) {
index = (i + slides.length) % slides.length;
tabs.forEach(function (t, n) {
var on = n === index;
t.setAttribute('aria-selected', String(on));
t.tabIndex = on ? 0 : -1;
slides[n].classList.toggle('is-active', on);
slides[n].toggleAttribute('inert', !on);
slides[n].setAttribute('aria-hidden', String(!on));
});
if (focus) tabs[index].focus();
restart();
}
function playing() { return !userPaused && !hoverPaused && !document.hidden; }
function restart() {
clearTimeout(timer);
slider.classList.remove('is-playing');
if (playing()) {
requestAnimationFrame(function () { requestAnimationFrame(function () { if (playing()) slider.classList.add('is-playing'); }); });
timer = setTimeout(function () { show(index + 1); }, DURATION);
}
}
function sync() {
toggle.setAttribute('aria-pressed', String(userPaused));
toggle.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
restart();
}
tabs.forEach(function (t, n) {
t.addEventListener('click', function () { show(n); });
t.addEventListener('keydown', function (e) {
var k = e.key, to = null;
if (k === 'ArrowRight') to = index + 1; else if (k === 'ArrowLeft') to = index - 1;
else if (k === 'Home') to = 0; else if (k === 'End') to = slides.length - 1;
if (to !== null) { e.preventDefault(); show(to, true); }
});
});
toggle.addEventListener('click', function () { userPaused = !userPaused; sync(); });
slider.addEventListener('mouseenter', function () { hoverPaused = true; slider.classList.add('is-paused-hover'); clearTimeout(timer); });
slider.addEventListener('mouseleave', function () { hoverPaused = false; slider.classList.remove('is-paused-hover'); restart(); });
slider.addEventListener('focusin', function () { hoverPaused = true; clearTimeout(timer); slider.classList.remove('is-playing'); });
slider.addEventListener('focusout', function (e) { if (!slider.contains(e.relatedTarget)) { hoverPaused = false; restart(); } });
document.addEventListener('visibilitychange', restart);
show(0); sync();
});
})();
(function () {
'use strict';
ITSG.$$('[data-tabs]').forEach(function (wrap) {
var tabs = ITSG.$$('[role="tab"]', wrap);
var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
function select(i, focus) {
tabs.forEach(function (t, n) {
var on = n === i;
t.setAttribute('aria-selected', String(on));
t.tabIndex = on ? 0 : -1;
panels[n].hidden = !on;
});
if (focus) {
tabs[i].focus();
tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: ITSG.reduce.matches ? 'auto' : 'smooth' });
}
}
tabs.forEach(function (t, n) {
t.addEventListener('click', function () { select(n); });
t.addEventListener('keydown', function (e) {
var k = e.key, to = null, last = tabs.length - 1;
if (k === 'ArrowDown' || k === 'ArrowRight') to = n === last ? 0 : n + 1;
else if (k === 'ArrowUp' || k === 'ArrowLeft') to = n === 0 ? last : n - 1;
else if (k === 'Home') to = 0; else if (k === 'End') to = last;
if (to !== null) { e.preventDefault(); select(to, true); }
});
});
select(0);
});
})();
(function () {
'use strict';
ITSG.$$('[data-carousel]').forEach(function (c) {
var track = ITSG.$('.carousel__track', c);
var prev = ITSG.$('[data-prev]', c), next = ITSG.$('[data-next]', c);
if (!track || !prev || !next) return;
function step() { var item = track.firstElementChild; return item ? item.getBoundingClientRect().width + 20 : track.clientWidth; }
function update() {
var max = track.scrollWidth - track.clientWidth - 2;
prev.disabled = track.scrollLeft <= 2;
next.disabled = track.scrollLeft >= max;
}
prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: ITSG.reduce.matches ? 'auto' : 'smooth' }); });
next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: ITSG.reduce.matches ? 'auto' : 'smooth' }); });
track.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
window.addEventListener('resize', update);
requestAnimationFrame(update);
});
})();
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