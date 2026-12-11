/* IT Serve Global v2 — hero slider, tabs, carousel */

/* ---------- Hero slider: auto-advancing tabs with pause (WCAG 2.2.2) ---------- */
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
      // retrigger the CSS progress bar on the next frame (no forced reflow)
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
    // Pause while the pointer or keyboard focus is inside the slider
    slider.addEventListener('mouseenter', function () { hoverPaused = true; slider.classList.add('is-paused-hover'); clearTimeout(timer); });
    slider.addEventListener('mouseleave', function () { hoverPaused = false; slider.classList.remove('is-paused-hover'); restart(); });
    slider.addEventListener('focusin', function () { hoverPaused = true; clearTimeout(timer); slider.classList.remove('is-playing'); });
    slider.addEventListener('focusout', function (e) { if (!slider.contains(e.relatedTarget)) { hoverPaused = false; restart(); } });
    document.addEventListener('visibilitychange', restart);
    show(0); sync();
  });
})();

/* ---------- Tabs (service explorer). Without JS every panel is visible. ---------- */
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

/* ---------- Scroll-snap carousel buttons ---------- */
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
