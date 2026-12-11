/* IT Serve Global v2 — core helpers, header, mega menus, mobile drawer */
var ITSG = (function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  return { root: root, reduce: reduce, $: $, $$: $$ };
})();

/* ---------- Sticky header state ---------- */
(function () {
  'use strict';
  var header = ITSG.$('.site-header');
  if (!header) return;
  var ticking = false;
  function update() { header.classList.toggle('is-scrolled', window.scrollY > 8); ticking = false; }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  requestAnimationFrame(update);
})();

/* ---------- Desktop mega menus (disclosure pattern) ---------- */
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
    // Hover intent for mouse users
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
    // Arrow-key movement between links inside an open panel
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

/* ---------- Mobile drawer + accordions ---------- */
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
  // Keep focus inside the drawer + toggle while open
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
