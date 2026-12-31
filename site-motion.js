/* ==========================================================================
   Sobo Math Quiet Luxury Motion Choreography — site-motion.js
   Calm Apple-style cubic-bezier(0.16, 1, 0.3, 1) glides · Zero bounces
   100% Zero-SDK · Zero-Cookie · Zero External Requests · Print & A11y Safe
   ========================================================================== */
(function () {
  'use strict';

  var LUXURY_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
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
        // Calm unhurried cascade capped at 270ms so long catalogs stay responsive
        var delay = Math.min(i * 45, 270);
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

  function revealVisible() {
    var vh = window.innerHeight || docEl.clientHeight || 800;
    var waiting = toArray(document.querySelectorAll('.sb-reveal-wait'));
    for (var i = 0; i < waiting.length; i++) {
      var el = waiting[i];
      var rect = el.getBoundingClientRect();
      if (rect.top <= vh + 80) {
        revealElement(el);
      }
    }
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
      rootMargin: '0px 0px -6% 0px',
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
      if (rect.top > vh + 16) {
        el.classList.add('sb-reveal-wait');
        io.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    }

    // Fast-scroll / anchor-jump safety sweep so below-fold sections never stay stuck at opacity 0
    var sweepTicking = false;
    window.addEventListener('scroll', function () {
      if (sweepTicking) return;
      sweepTicking = true;
      window.requestAnimationFrame(function () {
        sweepTicking = false;
        revealVisible();
      });
    }, { passive: true });
    window.setTimeout(revealVisible, 420);
  }

  function initScrollReveal() {
    applyStaggerDelays(document);

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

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

  // Frosted sticky obsidian topbar elevation state
  function initTopbarScroll() {
    var topbar = document.querySelector('.sb-topbar, header.topbar');
    if (!topbar) return;
    var ticking = false;

    function sync() {
      ticking = false;
      var scrolled = (window.scrollY || window.pageYOffset || 0) > 10;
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

  // Whisper-soft ambient champagne sheen on dark hero/spotlight surfaces (desktop fine pointer only)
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
          // Gently dampen travel range (12%-88%) so ambient glow stays poised
          var rawX = ((lastEvt.clientX - r.left) / r.width) * 100;
          var rawY = ((lastEvt.clientY - r.top) / r.height) * 100;
          var x = Math.max(12, Math.min(88, rawX));
          var y = Math.max(8, Math.min(72, rawY));
          el.style.setProperty('--sb-mx', x.toFixed(1) + '%');
          el.style.setProperty('--sb-my', y.toFixed(1) + '%');
        });
      }, { passive: true });
    });
  }

  // Subtle restrained press feedback for luxury buttons
  function initTactilePress() {
    if (reducedMotion) return;
    var selector = '.sb-btn, .sb-btn-ivory, .sb-btn-gold, .sb-btn-emerald, .sb-btn-navy, .sb-btn-cobalt, .sb-btn-ghost, .sb-btn-surface, .sb-btn-wa';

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

  // Calm panel entrance glide
  function animateIn(el) {
    if (!el || reducedMotion) return;
    el.classList.remove('sb-panel-enter');
    void el.offsetWidth;
    el.classList.add('sb-panel-enter');
  }

  // Poised circular mastery ring glide (zero overshoot)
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
    circleEl.style.transition = 'stroke-dashoffset 780ms ' + LUXURY_EASE;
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
    ease: LUXURY_EASE,
    refresh: function (root) {
      applyStaggerDelays(root || document);
      if (reducedMotion) revealAll();
      else revealVisible();
    },
    revealAll: revealAll,
    revealVisible: revealVisible,
    animateIn: animateIn,
    setRing: setRing
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
