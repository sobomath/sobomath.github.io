/* ==========================================================================
   Sobo Math Flagship Motion & Micro-Interactions — site-motion.js
   100% Zero-SDK · Zero-Cookie · Zero External Requests · Print & A11y Safe
   ========================================================================== */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var reduceMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  var reducedMotion = !!(reduceMotionQuery && reduceMotionQuery.matches);

  if (reducedMotion) {
    docEl.setAttribute('data-sb-reduced-motion', 'true');
  }

  var observer = null;
  var scrollArmed = false;

  function toArray(nodeList) {
    return Array.prototype.slice.call(nodeList || []);
  }

  function applyStaggerDelays(root) {
    var groups = toArray((root || document).querySelectorAll('.sb-stagger'));
    groups.forEach(function (group) {
      var children = toArray(group.children);
      for (var i = 0; i < children.length; i++) {
        // Cap stagger at 330ms so long lists (e.g. 80-unit grid) feel instant
        var delay = Math.min(i * 55, 330);
        children[i].style.setProperty('--sb-stagger-delay', delay + 'ms');
      }
    });
  }

  function revealElement(el) {
    if (!el) return;
    el.classList.remove('sb-reveal-wait');
    el.classList.add('is-visible');
    if (observer) {
      try { observer.unobserve(el); } catch (e) {}
    }
  }

  function revealAll() {
    var nodes = toArray(document.querySelectorAll('.sb-reveal, .sb-stagger'));
    nodes.forEach(revealElement);
  }

  function ensureObserver() {
    if (observer || reducedMotion || !('IntersectionObserver' in window)) {
      return observer;
    }
    observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          revealElement(entry.target);
        }
      }
    }, {
      rootMargin: '0px 0px -5% 0px',
      threshold: 0.04
    });
    return observer;
  }

  // Arms scroll-reveal ONLY for elements strictly below the current viewport
  // so initial load, above-the-fold LCP, SEO crawlers, and full-page screenshots
  // never render blank hidden sections.
  function armBelowFold() {
    if (scrollArmed || reducedMotion || !('IntersectionObserver' in window)) return;
    scrollArmed = true;

    var io = ensureObserver();
    if (!io) return;

    var vh = window.innerHeight || docEl.clientHeight || 800;
    var nodes = toArray(document.querySelectorAll('.sb-reveal, .sb-stagger'));
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains('is-visible')) continue;
      var rect = el.getBoundingClientRect();
      // Skip hidden containers (display:none -> width=0 & height=0) so dynamic panels never stay stuck
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.top > vh + 12) {
        el.classList.add('sb-reveal-wait');
        io.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    }
  }

  function initScrollReveal() {
    applyStaggerDelays(document);

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    // If restored mid-page, arm strictly below-the-fold items right away
    if ((window.scrollY || window.pageYOffset || 0) > 40) {
      armBelowFold();
      return;
    }

    var triggerArm = function () {
      window.removeEventListener('wheel', triggerArm);
      window.removeEventListener('touchmove', triggerArm);
      window.removeEventListener('scroll', triggerArm);
      window.removeEventListener('keydown', onNavKey);
      armBelowFold();
    };

    var onNavKey = function (e) {
      var k = e && e.key;
      if (k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'End') {
        triggerArm();
      }
    };

    window.addEventListener('wheel', triggerArm, { passive: true });
    window.addEventListener('touchmove', triggerArm, { passive: true });
    window.addEventListener('scroll', triggerArm, { passive: true });
    window.addEventListener('keydown', onNavKey, { passive: true });
  }

  // Frosted sticky topbar elevation state
  function initTopbarScroll() {
    var topbar = document.querySelector('.sb-topbar, header.topbar');
    if (!topbar) return;
    var ticking = false;

    function sync() {
      ticking = false;
      var scrolled = (window.scrollY || window.pageYOffset || 0) > 12;
      if (scrolled) {
        topbar.setAttribute('data-sb-scrolled', 'true');
      } else {
        topbar.removeAttribute('data-sb-scrolled');
      }
    }

    sync();
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(sync);
      }
    }, { passive: true });
  }

  // Whisper-soft specular spotlight on hero/spotlight containers (desktop fine pointer only)
  function initPointerSpotlight() {
    if (reducedMotion) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    var targets = toArray(document.querySelectorAll('.sb-hero, .sb-spotlight'));
    targets.forEach(function (el) {
      var raf = 0;
      var lastEvt = null;
      el.addEventListener('pointermove', function (evt) {
        lastEvt = evt;
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          raf = 0;
          if (!lastEvt) return;
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var x = Math.max(0, Math.min(100, ((lastEvt.clientX - r.left) / r.width) * 100));
          var y = Math.max(0, Math.min(100, ((lastEvt.clientY - r.top) / r.height) * 100));
          el.style.setProperty('--sb-mx', x.toFixed(1) + '%');
          el.style.setProperty('--sb-my', y.toFixed(1) + '%');
        });
      }, { passive: true });
    });
  }

  // Crisp tactile press state for touch buttons & segmented controls
  function initTactilePress() {
    if (reducedMotion) return;
    var selector = '.sb-btn, .sb-btn-gold, .sb-btn-emerald, .sb-btn-navy, .sb-btn-cobalt, .sb-btn-ghost, .sb-btn-surface, .sb-btn-wa';

    function clearPressed() {
      var active = document.querySelectorAll('[data-sb-pressed="true"]');
      for (var i = 0; i < active.length; i++) {
        active[i].removeAttribute('data-sb-pressed');
      }
    }

    document.addEventListener('pointerdown', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (btn && !btn.disabled) {
        btn.setAttribute('data-sb-pressed', 'true');
      }
    }, { passive: true });

    window.addEventListener('pointerup', clearPressed, { passive: true });
    window.addEventListener('pointercancel', clearPressed, { passive: true });
  }

  // Helper for animating dynamically shown panels or SVG circular mastery rings
  function animateIn(el) {
    if (!el || reducedMotion) return;
    el.classList.remove('sb-panel-enter');
    void el.offsetWidth;
    el.classList.add('sb-panel-enter');
  }

  function setRing(circleEl, percent) {
    if (!circleEl) return;
    var r = parseFloat(circleEl.getAttribute('r') || '40');
    var c = 2 * Math.PI * r;
    var pct = Math.max(0, Math.min(100, Number(percent) || 0));
    circleEl.style.strokeDasharray = c.toFixed(2);
    if (reducedMotion) {
      circleEl.style.strokeDashoffset = (c * (1 - pct / 100)).toFixed(2);
      return;
    }
    circleEl.style.transition = 'stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1)';
    circleEl.style.strokeDashoffset = c.toFixed(2);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        circleEl.style.strokeDashoffset = (c * (1 - pct / 100)).toFixed(2);
      });
    });
  }

  function init() {
    docEl.classList.add('sb-motion-ready');
    initScrollReveal();
    initTopbarScroll();
    initPointerSpotlight();
    initTactilePress();
  }

  // Always guarantee 100% visibility before printing
  window.addEventListener('beforeprint', revealAll);

  if (reduceMotionQuery && reduceMotionQuery.addEventListener) {
    reduceMotionQuery.addEventListener('change', function (e) {
      reducedMotion = !!e.matches;
      if (reducedMotion) {
        docEl.setAttribute('data-sb-reduced-motion', 'true');
        revealAll();
      }
    });
  }

  window.SoboMotion = {
    refresh: function (root) {
      applyStaggerDelays(root || document);
      if (reducedMotion) revealAll();
    },
    revealAll: revealAll,
    animateIn: animateIn,
    setRing: setRing
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
