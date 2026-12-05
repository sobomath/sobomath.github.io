/**
 * frac-wall-lab.js — 分數燈籠坊：等值牆＋數線（4N6）.
 *
 * MathFracWallLab.mount({ root, eventKey })
 *
 * Polypad / PhET Equality Lab verbs on a FIXED whole:
 * shade → rename (×2 / ×3) → previous layer stays aligned → number-line bead stays.
 * Stacked rows (Mathigon wall) + dashed half-mark referee.
 * Two-way: tap cells or snap-drag the bead. Construct complete, not 4-option MC.
 * (renderSolver-style construct)
 */
window.MathFracWallLab = (function () {
  'use strict';

  var WHOLE_PX = 280;
  var MAX_DEN = 12;
  var TARGET_N = 1;
  var TARGET_D = 2;

  function resolveRoot(root) {
    if (!root) return null;
    if (typeof root === 'string') return document.getElementById(root);
    return root;
  }

  function core() {
    return window.MathFracWallCore || null;
  }

  function injectCSS() {
    if (document.getElementById('mathFracWallLabCSS')) return;
    var css = document.createElement('style');
    css.id = 'mathFracWallLabCSS';
    css.textContent =
      '.mfw-mount{--brand:#e65100;--ok:#2e7d32;--wait:#ef6c00;--ink:#4a2800;--whole:' + WHOLE_PX + 'px;margin:12px 0;padding:12px;border-radius:14px;background:linear-gradient(160deg,rgba(255,179,0,.12),rgba(230,81,0,.08));border:1.5px solid rgba(230,81,0,.28)}' +
      '.mfw-mount.compact{padding:8px;margin:8px 0}' +
      '.mfw-title{font-weight:900;color:var(--ink);margin-bottom:6px;font-size:.95rem}' +
      '.mfw-mount.compact .mfw-title{font-size:.88rem;margin-bottom:4px}' +
      '.mfw-hint{font-size:.88rem;font-weight:800;color:#6b4423;line-height:1.45;margin-bottom:8px}' +
      '.mfw-mount.compact .mfw-hint{font-size:.8rem;margin-bottom:4px;line-height:1.35}' +
      '.mfw-stack{width:var(--whole);max-width:88vw;margin:10px auto 0;position:relative}' +
      '.mfw-half-mark{position:absolute;left:50%;top:0;bottom:0;width:0;border-left:2px dashed #bf360c;opacity:.7;z-index:2;pointer-events:none;transform:translateX(-1px)}' +
      '.mfw-row-wrap{margin:0 0 6px}' +
      '.mfw-row-cap{font-size:.7rem;font-weight:800;color:#6b4423;margin:0 0 2px}' +
      '.mfw-wall{display:flex;height:40px;border:3px solid #ffcc80;border-radius:10px;overflow:hidden;background:#fff8e1;box-sizing:border-box}' +
      '.mfw-wall.live{height:48px;border-color:#e65100}' +
      '.mfw-cell{flex:1 1 0;min-width:14px;min-height:36px;border-right:2px solid #e65100;background:#fff3e0;touch-action:manipulation;padding:0}' +
      '.mfw-wall.live .mfw-cell{min-height:44px;cursor:pointer}' +
      '.mfw-wall.frozen .mfw-cell{cursor:default}' +
      '.mfw-cell:last-child{border-right:none}' +
      '.mfw-cell.on{background:linear-gradient(180deg,#ffb300,#ef6c00)}' +
      '.mfw-cell:focus{outline:2px solid #bf360c;outline-offset:-2px}' +
      '.mfw-ctrls{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0 6px}' +
      '.mfw-btn{min-width:5.4em;min-height:44px;padding:10px 12px;border-radius:12px;border:2px solid #ffcc80;background:#fff;font-weight:900;color:var(--ink);cursor:pointer;touch-action:manipulation}' +
      '.mfw-btn:hover:not(:disabled){border-color:var(--brand);background:#fff8e1}' +
      '.mfw-btn:disabled{opacity:.5;cursor:default}' +
      '.mfw-line-wrap{width:var(--whole);max-width:88vw;margin:16px auto 4px;position:relative;padding:18px 0 8px}' +
      '.mfw-line{height:4px;background:#bf360c;border-radius:2px;position:relative}' +
      '.mfw-tick{position:absolute;top:-6px;width:2px;height:16px;background:#bf360c;transform:translateX(-1px)}' +
      '.mfw-end{position:absolute;top:14px;font-size:.72rem;font-weight:900;color:#6b4423}' +
      '.mfw-end.zero{left:0}' +
      '.mfw-end.one{right:0}' +
      '.mfw-bead{position:absolute;top:-14px;width:28px;height:28px;margin-left:-14px;border-radius:50%;background:#ffb300;border:3px solid #e65100;cursor:ew-resize;touch-action:none;box-shadow:0 1px 4px rgba(191,54,12,.25)}' +
      '.mfw-clues{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;max-width:360px;margin:10px auto 0}' +
      '.mfw-mount.compact .mfw-clues{gap:4px;margin-top:6px}' +
      '.mfw-clue{padding:8px 8px;border-radius:10px;border:1.5px solid #ffcc80;background:#fff;font-weight:800;font-size:.78rem;color:#6b4423;text-align:center;min-height:44px;display:flex;align-items:center;justify-content:center}' +
      '.mfw-mount.compact .mfw-clue{min-height:36px;padding:4px 6px;font-size:.72rem}' +
      '.mfw-mount.compact .mfw-clues{display:none}' +
      '.mfw-mount.compact .mfw-msg{min-height:0;margin-top:4px}' +
      '.mfw-clue.ok{background:#e8f5e9;border-color:#66bb6a;color:var(--ok)}' +
      '.mfw-clue.wait{background:#fff8e1;border-color:#ffcc80;color:var(--wait)}' +
      '.mfw-msg{text-align:center;font-weight:800;color:var(--ink);line-height:1.45;min-height:1.5em;margin-top:8px}' +
      '.mfw-msg.ok{color:var(--ok)}' +
      '.mfw-actions{display:flex;justify-content:center;margin-top:8px}' +
      '@media (max-width:420px){.mfw-clues{grid-template-columns:1fr}}' +
      '@media (prefers-reduced-motion:reduce){.mfw-bead,.mfw-cell{transition:none}}';
    document.head.appendChild(css);
  }

  function fire(root, eventKey, detail) {
    try {
      root.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: detail || {} }));
    } catch (e0) {}
    try {
      if (window.EventTracker) EventTracker.log(eventKey, detail || {});
    } catch (e1) {}
  }

  function mount(opts) {
    injectCSS();
    opts = opts || {};
    var root = resolveRoot(opts.root);
    if (!root) return null;

    function t(zh, sc2, en) {
      if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc2, en);
      if (window.UnitCommon && UnitCommon.t) return UnitCommon.t(zh, sc2, en);
      try { if (localStorage.getItem('lang') === 'en') return (en != null && en !== '') ? en : zh; } catch (e) {}
      try { if (localStorage.getItem('lang') === 'sc') return (sc2 != null && sc2 !== '') ? sc2 : zh; } catch (e2) {}
      return zh;
    }

    var C = core();
    var eventKey = opts.eventKey || 'frac-wall-lab';
    var n = 0;
    var d = 2;
    var expanded = false;
    var done = false;
    var dragging = false;
    var layers = [];

    root.classList.add('mfw-mount');
    if (opts.compact) root.classList.add('compact');
    root.setAttribute('data-ad-interactive', 'frac-wall-lab');
    root.setAttribute('data-cpa-skill', '4N6');
    root.setAttribute('data-construct', '1');
    root.setAttribute('data-testid', opts.testId || 'frac-wall-lab');

    var HINT_ZH = '先塗一半，再按 ×2。格子變密，塗色長度不變。';
    var HINT_SC = '先涂一半，再按 ×2。格子变密，涂色长度不变。';
    var HINT_EN = 'Shade one half, then tap ×2. More cuts, same shaded length.';

    root.innerHTML =
      '<div class="mfw-title" data-zh="等值牆" data-sc="等值墙" data-en="Equivalent wall">' +
        t('等值牆', '等值墙', 'Equivalent wall') + '</div>' +
      '<div class="mfw-hint" data-zh="' + HINT_ZH + '" data-sc="' + HINT_SC + '" data-en="' + HINT_EN + '">' +
        t(HINT_ZH, HINT_SC, HINT_EN) +
      '</div>' +
      '<div class="mfw-stack" data-mfw="stack">' +
        '<div class="mfw-half-mark" aria-hidden="true"></div>' +
        '<div data-mfw="layers"></div>' +
      '</div>' +
      '<div class="mfw-ctrls">' +
        '<button type="button" class="mfw-btn" data-mfw="plus">' + t('塗一格', '涂一格', 'Shade one') + '</button>' +
        '<button type="button" class="mfw-btn" data-mfw="minus">' + t('清一格', '清一格', 'Clear one') + '</button>' +
        '<button type="button" class="mfw-btn" data-mfw="x2">' + t('×2', '×2', '×2') + '</button>' +
        '<button type="button" class="mfw-btn" data-mfw="x3">' + t('×3', '×3', '×3') + '</button>' +
      '</div>' +
      '<div class="mfw-line-wrap" data-mfw="linewrap">' +
        '<div class="mfw-line" data-mfw="line"></div>' +
        '<button type="button" class="mfw-bead" data-mfw="bead" role="slider" aria-valuemin="0" aria-valuemax="2" aria-valuenow="0" aria-label="' + t('拖珠子對齊格子', '拖珠子对齐格子', 'Drag the bead to snap to a tick') + '"></button>' +
        '<span class="mfw-end zero">0</span>' +
        '<span class="mfw-end one">1</span>' +
      '</div>' +
      '<div class="mfw-clues">' +
        '<div class="mfw-clue wait" data-clue="half"></div>' +
        '<div class="mfw-clue wait" data-clue="rename"></div>' +
        '<div class="mfw-clue wait" data-clue="line"></div>' +
      '</div>' +
      '<div class="mfw-msg" data-mfw="msg"></div>' +
      '<div class="mfw-actions"><button type="button" class="btn-secondary" data-mfw="reset">' + t('重新開始', '重新开始', 'Start again') + '</button></div>';

    var layersEl = root.querySelector('[data-mfw="layers"]');
    var lineEl = root.querySelector('[data-mfw="line"]');
    var wrapEl = root.querySelector('[data-mfw="linewrap"]');
    var beadEl = root.querySelector('[data-mfw="bead"]');
    var msgEl = root.querySelector('[data-mfw="msg"]');
    var plusBtn = root.querySelector('[data-mfw="plus"]');
    var minusBtn = root.querySelector('[data-mfw="minus"]');
    var x2Btn = root.querySelector('[data-mfw="x2"]');
    var x3Btn = root.querySelector('[data-mfw="x3"]');
    var resetBtn = root.querySelector('[data-mfw="reset"]');
    var clueHalf = root.querySelector('[data-clue="half"]');
    var clueRename = root.querySelector('[data-clue="rename"]');
    var clueLine = root.querySelector('[data-clue="line"]');

    function pos() {
      if (C && C.linePos) return C.linePos(n, d, 1);
      return d ? n / d : 0;
    }

    function isHalf() {
      if (C && C.equalValue) return C.equalValue(n, d, TARGET_N, TARGET_D);
      return n * TARGET_D === TARGET_N * d;
    }

    function clueState() {
      var halfOk = isHalf();
      var renameOk = expanded && d > 2;
      var lineOk = Math.abs(pos() - 0.5) < 0.001;
      return { halfOk: halfOk, renameOk: renameOk, lineOk: lineOk, all: halfOk && renameOk && lineOk };
    }

    function setClue(el, ok, okText, waitText) {
      el.className = 'mfw-clue ' + (ok ? 'ok' : 'wait');
      el.textContent = ok ? okText : waitText;
    }

    function renderClues(st) {
      setClue(clueHalf, st.halfOk,
        t('塗色是一半', '涂色是一半', 'Shaded length is one half'),
        t('塗色：尚未一半', '涂色：尚未一半', 'Shade: not yet one half'));
      setClue(clueRename, st.renameOk,
        t('格子已倍增', '格子已倍增', 'Cuts have been renamed'),
        t('格子：尚未倍增', '格子：尚未倍增', 'Cuts: not yet renamed'));
      setClue(clueLine, st.lineOk,
        t('數線停在一半', '数线停在一半', 'The point stays at one half'),
        t('數線：尚未一半', '数线：尚未一半', 'Line: not yet at one half'));
    }

    function renderWall() {
      var html = '';
      var i;
      var r;
      function cells(nn, dd, live) {
        var bits = '';
        var j;
        for (j = 0; j < dd; j++) {
          var on = j < nn ? ' on' : '';
          if (live) {
            bits +=
              '<button type="button" class="mfw-cell' + on + '"' +
              ' data-mfw-cell="' + j + '"' +
              ' aria-label="' + t('第 ', '第 ', 'Cell ') + (j + 1) + t(' 格', ' 格', '') + '"></button>';
          } else {
            bits += '<span class="mfw-cell' + on + '" aria-hidden="true"></span>';
          }
        }
        return bits;
      }
      for (i = 0; i < layers.length; i++) {
        r = layers[i];
        html +=
          '<div class="mfw-row-wrap">' +
            '<div class="mfw-row-cap">' + t('切開前（對齊）', '切开前（对齐）', 'Before the extra cuts (aligned)') + '</div>' +
            '<div class="mfw-wall frozen" role="img" aria-label="' + t('上一層分數牆', '上一层分数墙', 'Previous wall layer') + '">' +
              cells(r.n, r.d, false) +
            '</div>' +
          '</div>';
      }
      html +=
        '<div class="mfw-row-wrap">' +
          '<div class="mfw-row-cap">' + (layers.length ?
            t('這一層（格子更密）', '这一层（格子更密）', 'This layer (denser cuts)') :
            t('這一層', '这一层', 'This layer')) + '</div>' +
          '<div class="mfw-wall live" data-mfw="wall" role="group" aria-label="' + t('等值分數牆', '等值分数墙', 'Equivalent fraction wall') + '">' +
            cells(n, d, true) +
          '</div>' +
        '</div>';
      layersEl.innerHTML = html;
    }

    function renderLine() {
      var ticksList = (C && C.ticks) ? C.ticks(d, 1) : [0, 1];
      var tickHtml = '';
      var i;
      for (i = 0; i < ticksList.length; i++) {
        tickHtml += '<span class="mfw-tick" data-mfw-tick="' + ticksList[i] + '" style="left:' +
          (ticksList[i] * 100) + '%"></span>';
      }
      lineEl.innerHTML = tickHtml;
      beadEl.style.left = (pos() * 100) + '%';
      beadEl.setAttribute('aria-valuemin', '0');
      beadEl.setAttribute('aria-valuemax', String(d));
      beadEl.setAttribute('aria-valuenow', String(n));
    }

    function render() {
      var st = clueState();
      renderWall();
      renderLine();
      renderClues(st);
      plusBtn.disabled = done || n >= d;
      minusBtn.disabled = done || n <= 0;
      x2Btn.disabled = done || d * 2 > MAX_DEN;
      x3Btn.disabled = done || d * 3 > MAX_DEN;
      if (done) {
        msgEl.className = 'mfw-msg ok';
        msgEl.textContent = t(
          '完成！格子變密，長度沒有變。點仍停在一半。',
          '完成！格子变密，长度没有变。点仍停在一半。',
          'Done! More cuts, same length. The point still sits at one half.'
        );
      } else if (opts.compact) {
        msgEl.className = 'mfw-msg';
        msgEl.textContent = '';
      } else {
        msgEl.className = 'mfw-msg';
        msgEl.textContent = t(
          '棒上不印分數。線索燈全綠才算完成。',
          '棒上不印分数。线索灯全绿才算完成。',
          'The bar does not print the fraction. Finish when every clue light is green.'
        );
      }
    }

    function constructComplete() {
      var st = clueState();
      if (!st.all || done) return;
      done = true;
      plusBtn.disabled = true;
      minusBtn.disabled = true;
      x2Btn.disabled = true;
      x3Btn.disabled = true;
      render();
      fire(root, eventKey, { type: 'complete', action: 'complete', n: n, d: d, construct: true });
    }

    function setND(nn, dd, via) {
      if (done) return;
      if (dd < 1) dd = 1;
      if (dd > MAX_DEN) dd = MAX_DEN;
      if (nn < 0) nn = 0;
      if (nn > dd) nn = dd;
      n = nn;
      d = dd;
      fire(root, eventKey, { type: 'adjust', n: n, d: d, via: via || 'step' });
      render();
      constructComplete();
    }

    function rename(k) {
      if (done) return;
      if (d * k > MAX_DEN) return;
      var pack = (C && C.stackAfterExpand) ? C.stackAfterExpand(n, d, k) : null;
      var next = pack && pack.after ? pack.after : ((C && C.expand) ? C.expand(n, d, k) : { n: n * k, d: d * k });
      layers.push({ n: n, d: d });
      if (layers.length > 2) layers.shift();
      expanded = true;
      setND(next.n, next.d, 'rename-x' + k);
    }

    function clientX(ev) {
      if (ev.touches && ev.touches[0]) return ev.touches[0].clientX;
      if (ev.changedTouches && ev.changedTouches[0]) return ev.changedTouches[0].clientX;
      return ev.clientX;
    }

    function nFromClientX(x) {
      var rect = wrapEl.getBoundingClientRect();
      if (!rect.width) return n;
      var t = (x - rect.left) / rect.width;
      var tick = (C && C.snapTick) ? C.snapTick(t, d, 1) : Math.round(t * d);
      if (tick < 0) tick = 0;
      if (tick > d) tick = d;
      return tick;
    }

    function onMove(ev) {
      if (!dragging || done) return;
      if (ev.cancelable) ev.preventDefault();
      setND(nFromClientX(clientX(ev)), d, 'snap-drag');
    }

    function onUp() {
      dragging = false;
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    }

    function startDrag(ev) {
      if (done) return;
      dragging = true;
      if (ev.cancelable) ev.preventDefault();
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('touchmove', onMove, { passive: false });
      document.addEventListener('touchend', onUp);
      setND(nFromClientX(clientX(ev)), d, 'snap');
    }

    layersEl.addEventListener('click', function (ev) {
      var cell = ev.target && ev.target.closest ? ev.target.closest('[data-mfw-cell]') : null;
      if (!cell || done) return;
      setND(Number(cell.getAttribute('data-mfw-cell')) + 1, d, 'tap-cell');
    });

    beadEl.addEventListener('pointerdown', startDrag);
    beadEl.addEventListener('mousedown', startDrag);
    beadEl.addEventListener('touchstart', startDrag, { passive: false });
    beadEl.addEventListener('keydown', function (ev) {
      if (done) return;
      var key = ev.key;
      if (key === 'ArrowRight' || key === 'ArrowUp') {
        ev.preventDefault();
        setND(n + 1, d, 'key');
      } else if (key === 'ArrowLeft' || key === 'ArrowDown') {
        ev.preventDefault();
        setND(n - 1, d, 'key');
      } else if (key === 'Home') {
        ev.preventDefault();
        setND(0, d, 'key');
      } else if (key === 'End') {
        ev.preventDefault();
        setND(d, d, 'key');
      }
    });

    plusBtn.addEventListener('click', function () { setND(n + 1, d, 'plus'); });
    minusBtn.addEventListener('click', function () { setND(n - 1, d, 'minus'); });
    x2Btn.addEventListener('click', function () { rename(2); });
    x3Btn.addEventListener('click', function () { rename(3); });
    resetBtn.addEventListener('click', function () {
      n = 0;
      d = 2;
      expanded = false;
      done = false;
      layers = [];
      render();
      fire(root, eventKey, { type: 'reset' });
    });

    render();
    fire(root, eventKey, { type: 'mount' });

    return { reset: function () { resetBtn.click(); }, el: root, constructComplete: constructComplete };
  }

  return { mount: mount, injectCSS: injectCSS };
})();
