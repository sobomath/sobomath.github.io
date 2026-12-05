/**
 * balance-scale.js — 天平 model for equations (CRA: 「等式 = 兩邊一樣重」).
 *
 * MathBalanceScale.render(el, { leftX, leftC, rightX, rightC, hideLabel, leftXGroups, combineOp })
 * MathBalanceScale.renderSolver(el, same numeric props, or { left:"2x+3", right:"11" })
 *
 * Solver pedagogy (GeoGebra-style inverse ops, not slogans):
 *   2x + 3 = 11 → take the same 3 unit weights off both pans together
 *               → share both pans into 2 equal groups → x = 4
 *   x − 3 = 8   → put the same 3 unit weights on both pans together → x = 11
 *   3(x+2)=15   → expand to 3x+6=15, then take-then-share
 */
var MathBalanceScale = (function(){
  'use strict';

  function t(zh, sc, en) {
    if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc, en);
    if (window.UnitCommon && UnitCommon.t) return UnitCommon.t(zh, sc, en);
    try { if (localStorage.getItem('lang') === 'en') return (en != null && en !== '') ? en : zh; } catch (e) {}
    try { if (localStorage.getItem('lang') === 'sc') return (sc != null && sc !== '') ? sc : zh; } catch (e2) {}
    return zh;
  }

  function n0(v) {
    if (v == null || v === '') return 0;
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function injectCSS(){
    if (document.getElementById('mathBalanceCSS')) return;
    var css = document.createElement('style');
    css.id = 'mathBalanceCSS';
    css.textContent =
      '.mbs-wrap{text-align:center;padding:8px 0;}' +
      '.mbs-goal{display:inline-block;margin:0 auto 6px;padding:5px 12px;border-radius:999px;background:#e8f3fd;border:1.5px solid #90caf9;color:#0d3b66;font-size:0.82rem;font-weight:900;line-height:1.4;}' +
      '.mbs-svg{max-width:320px;width:100%;height:auto;display:block;margin:0 auto;transform-origin:50% 24%;}' +
      '.mbs-svg.mbs-tilt{animation:mbs-tilt .45s ease;}' +
      '@keyframes mbs-tilt{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-4deg)}65%{transform:rotate(3.5deg)}}' +
      '.mbs-eq{font-size:1.12rem;font-weight:900;color:#143a57;margin-top:6px;font-variant-numeric:tabular-nums;}' +
      '.mbs-hole-tip{display:none;margin:6px auto;max-width:340px;padding:6px 10px;border-radius:10px;background:#fff8e1;border:1.5px dashed #ffb74d;color:#6d4c00;font-size:0.8rem;font-weight:800;line-height:1.4;}' +
      '.mbs-hole-tip.show{display:block;}' +
      '.mbs-tape{margin:8px auto 6px;max-width:340px;padding:8px 11px;border-radius:12px;background:#fff;border:1.5px solid #d2e4f4;text-align:left;font-size:0.82rem;font-weight:800;color:#1b4365;line-height:1.6;}' +
      '.mbs-tape-row{display:flex;justify-content:space-between;gap:8px;border-bottom:1px dashed #e3eff9;padding:2px 0;}' +
      '.mbs-tape-row:last-child{border-bottom:none;color:#0d47a1;font-weight:900;}' +
      '.mbs-tape-op{color:#546e7a;}' +
      '.mbs-combine-hint,.mbs-cap{font-size:0.84rem;color:#5a4634;margin:4px 0 4px;font-weight:700;line-height:1.45;}' +
      '.mbs-log{font-size:0.86rem;color:#1565C0;min-height:20px;margin:6px 0;font-weight:800;line-height:1.45;}' +
      '.mbs-btns{display:flex;flex-direction:column;gap:8px;max-width:300px;margin:0 auto;}' +
      '.mbs-btns .btn-primary,.mbs-btns .btn-secondary{min-height:44px;}' +
      '.mbs-btns .btn-primary:disabled{opacity:.42;cursor:default;}' +
      '.mbs-found{font-size:1.25rem;font-weight:900;color:#1565C0;text-align:center;padding:10px;background:#e3f2fd;border-radius:12px;border:1.5px solid #90caf9;}' +
      '.mbs-check{margin-top:8px;font-size:0.88rem;font-weight:800;color:#2e7d32;}' +
      '.mbs-one.is-lift,.mbs-x.is-lift{opacity:.28;}' +
      '.mbs-one{cursor:pointer;pointer-events:all;}' +
      '.mbs-one circle,.mbs-one text{pointer-events:none;}' +
      '.mbs-hint-bad{color:#c62828;font-weight:800;font-size:0.84rem;margin:4px 0;}' +
      '@media (prefers-reduced-motion: reduce){.mbs-one.is-lift,.mbs-x.is-lift{opacity:.4;}.mbs-svg.mbs-tilt{animation:none;}}';
    document.head.appendChild(css);
  }

  function pan(cx, cy, items, view){
    view = view || {};
    var g = '<line x1="' + cx + '" y1="40" x2="' + cx + '" y2="' + (cy - 14) + '" stroke="#8d6e63" stroke-width="3"/>';
    g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="62" ry="12" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/>';
    var n = items.length;
    var perRow = 5;
    var i;
    for (i = 0; i < n; i++) {
      var row = Math.floor(i / perRow);
      var col = i % perRow;
      var rowCount = Math.min(perRow, n - row * perRow);
      var bx = cx - (rowCount * 24) / 2 + col * 24 + 2;
      var by = cy - 16 - row * 24;
      var lift = !!(items[i].lift);
      var cls = (items[i].t === 'x' ? 'mbs-x' : 'mbs-one') + (lift ? ' is-lift' : '');
      if (items[i].t === 'sep') {
        g += '<text x="' + (bx + 10) + '" y="' + (by + 15) + '" text-anchor="middle" font-size="14" fill="#bf360c" font-weight="bold">' +
          (items[i].op || '+') + '</text>';
      } else if (items[i].t === 'x') {
        var fill = items[i].g === 1 ? '#7e57c2' : '#5c6bc0';
        var stroke = items[i].g === 1 ? '#4527a0' : '#283593';
        g += '<g class="' + cls + '" data-kind="x" data-pan="' + (view.pan || '') + '">';
        g += '<rect x="' + bx + '" y="' + by + '" width="20" height="18" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>';
        g += '<text x="' + (bx + 10) + '" y="' + (by + 14) + '" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">x</text></g>';
      } else if (items[i].t === 'hole') {
        g += '<g class="mbs-hole" data-kind="hole">';
        g += '<circle cx="' + (bx + 10) + '" cy="' + (by + 9) + '" r="9" fill="#fff8e1" stroke="#ff8f00" stroke-width="1.5" stroke-dasharray="3 2"/>';
        g += '</g>';
      } else {
        g += '<g class="' + cls + '" data-kind="1" data-pan="' + (view.pan || '') + '" data-hit="1">';
        g += '<circle cx="' + (bx + 10) + '" cy="' + (by + 9) + '" r="9" fill="#ffd54f" stroke="#ff8f00" stroke-width="1.5"/>';
        g += '<text x="' + (bx + 10) + '" y="' + (by + 13) + '" text-anchor="middle" font-size="10" fill="#5d4037" font-weight="bold">1</text></g>';
      }
    }
    return g;
  }

  function items(xn, cn, liftOnes){
    var a = [], i;
    liftOnes = liftOnes || 0;
    for (i = 0; i < xn; i++) a.push({ t: 'x', g: 0 });
    for (i = 0; i < cn; i++) a.push({ t: '1', lift: i < liftOnes });
    return a;
  }

  function itemsWithHoles(xn, cn, liftOnes){
    var pos = cn > 0 ? cn : 0;
    var holes = cn < 0 ? -cn : 0;
    var a = items(xn, pos, liftOnes);
    var i;
    for (i = 0; i < holes; i++) a.push({ t: 'hole' });
    return a;
  }

  function itemsGrouped(groups, op, cn){
    var a = [], gi, i;
    groups = groups || [];
    for (gi = 0; gi < groups.length; gi++) {
      if (gi > 0) a.push({ t: 'sep', op: op || '+' });
      for (i = 0; i < groups[gi]; i++) a.push({ t: 'x', g: gi });
    }
    for (i = 0; i < (cn || 0); i++) a.push({ t: '1' });
    return a;
  }

  /** Draw a copies of (x + innerC) as dashed groups (visible expand). */
  function panParen(cx, cy, copies, innerC){
    copies = Math.max(2, copies | 0);
    innerC = innerC || 0;
    var g = '<line x1="' + cx + '" y1="40" x2="' + cx + '" y2="' + (cy - 14) + '" stroke="#8d6e63" stroke-width="3"/>';
    g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="70" ry="12" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/>';
    var rowH = 24;
    var top = cy - 14 - copies * rowH;
    if (top < 46) top = 46;
    var gi, k, bx, by;
    for (gi = 0; gi < copies; gi++) {
      var tok = 1 + innerC;
      var w = tok * 16 + 10;
      var gx = cx - w / 2;
      by = top + gi * rowH;
      g += '<rect x="' + gx + '" y="' + (by - 2) + '" width="' + w + '" height="22" rx="5" fill="none" stroke="#1565C0" stroke-width="1.4" stroke-dasharray="3 2"/>';
      bx = gx + 4;
      g += '<rect x="' + bx + '" y="' + (by + 1) + '" width="16" height="14" rx="3" fill="#5c6bc0" stroke="#283593" stroke-width="1.2"/>';
      g += '<text x="' + (bx + 8) + '" y="' + (by + 12) + '" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">x</text>';
      for (k = 0; k < innerC; k++) {
        bx = gx + 22 + k * 16;
        g += '<circle cx="' + (bx + 8) + '" cy="' + (by + 9) + '" r="6" fill="#ffd54f" stroke="#ff8f00" stroke-width="1.2"/>';
      }
    }
    return g;
  }

  /** Draw each equal share in its own dashed frame (visible ÷). */
  function panSplit(cx, cy, xn, cn, parts){
    parts = Math.max(2, parts | 0);
    var xEach = Math.round(xn / parts);
    var cEach = Math.round(cn / parts);
    var g = '<line x1="' + cx + '" y1="40" x2="' + cx + '" y2="' + (cy - 14) + '" stroke="#8d6e63" stroke-width="3"/>';
    g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="70" ry="12" fill="#cfd8dc" stroke="#607d8b" stroke-width="2"/>';
    var gap = 58;
    var start = cx - ((parts - 1) * gap) / 2;
    var p;
    for (p = 0; p < parts; p++) {
      var gx = start + p * gap;
      var gy = cy - 28;
      g += '<rect x="' + (gx - 26) + '" y="' + (gy - 22) + '" width="52" height="44" rx="8" fill="none" stroke="#1565C0" stroke-width="1.6" stroke-dasharray="4 3"/>';
      var k, bx, by;
      for (k = 0; k < xEach; k++) {
        bx = gx - 10;
        by = gy - 16 + k * 4;
        g += '<rect x="' + bx + '" y="' + by + '" width="20" height="18" rx="4" fill="#5c6bc0" stroke="#283593" stroke-width="1.5"/>';
        g += '<text x="' + (bx + 10) + '" y="' + (by + 14) + '" text-anchor="middle" font-size="12" fill="#fff" font-weight="bold">x</text>';
      }
      for (k = 0; k < cEach; k++) {
        var col = k % 2;
        var row = Math.floor(k / 2);
        bx = gx - 14 + col * 16;
        by = gy - 8 + row * 14;
        g += '<circle cx="' + (bx + 8) + '" cy="' + (by + 6) + '" r="7" fill="#ffd54f" stroke="#ff8f00" stroke-width="1.4"/>';
      }
    }
    return g;
  }

  function sideStr(x, c){
    var xp = '';
    if (x > 0) xp = (x === 1 ? '' : String(x)) + 'x';
    if (c > 0) return xp ? (xp + ' + ' + c) : String(c);
    if (c < 0) return xp ? (xp + ' − ' + (-c)) : String(c);
    return xp || '0';
  }

  function eqStr(lx, lc, rx, rc, groups, op, expandN, expandC){
    if ((expandN || 0) >= 2) {
      return expandN + '(x' + (expandC ? ' + ' + expandC : '') + ') = ' + sideStr(rx, rc);
    }
    if (groups && groups.length >= 2) {
      var left = groups[0] + 'x ' + (op || '+') + ' ' + groups[1] + 'x';
      return left + ' = ' + sideStr(rx, rc);
    }
    return sideStr(lx, lc) + ' = ' + sideStr(rx, rc);
  }

  function effectiveLeftX(config){
    if (config.leftXGroups && config.leftXGroups.length >= 2) {
      var d = Number(config.leftXGroups[0]) || 0;
      var e = Number(config.leftXGroups[1]) || 0;
      var op = config.combineOp || '+';
      return (op === '−' || op === '-') ? (d - e) : (d + e);
    }
    return config.leftX || 0;
  }

  function parseExpr(raw){
    if (raw == null || raw === '') return { x: 0, c: 0 };
    if (typeof raw === 'number' && isFinite(raw)) return { x: 0, c: Number(raw) };
    var s = String(raw).replace(/\s+/g, '').replace(/×/g, '');
    var x = 0, c = 0;
    var xm = s.match(/(\d*)x/i);
    if (xm) {
      x = xm[1] === '' ? 1 : parseInt(xm[1], 10);
      s = s.replace(/(\d*)x/i, '');
    }
    s = s.replace(/^\+/, '');
    if (s !== '' && /^[+-]?\d+$/.test(s)) c = parseInt(s, 10);
    return { x: x, c: c };
  }

  function normalizeSolverConfig(config){
    config = config || {};
    if ((config.expandN || 0) >= 2) {
      var en = Number(config.expandN);
      var ec = n0(config.expandC);
      return {
        leftX: n0(config.leftX) || en,
        leftC: (config.leftC != null && config.leftC !== '') ? n0(config.leftC) : (en * ec),
        rightX: n0(config.rightX),
        rightC: n0(config.rightC),
        expandN: en,
        expandC: ec,
        preview: !!config.preview
      };
    }
    if (config.leftXGroups && config.leftXGroups.length >= 2) {
      return {
        leftX: effectiveLeftX(config) || 1,
        leftC: n0(config.leftC),
        rightX: n0(config.rightX),
        rightC: n0(config.rightC),
        leftXGroups: config.leftXGroups.slice(),
        combineOp: config.combineOp || '+',
        preview: !!config.preview
      };
    }
    var hasNum = (config.leftX != null) || (config.leftC != null) ||
      (config.rightC != null) || (config.rightX != null);
    if (hasNum) {
      return {
        leftX: n0(config.leftX),
        leftC: n0(config.leftC),
        rightX: n0(config.rightX),
        rightC: n0(config.rightC),
        preview: !!config.preview
      };
    }
    if (typeof config.left === 'string' || typeof config.right === 'string') {
      var L = parseExpr(config.left);
      var R = parseExpr(config.right);
      return { leftX: L.x, leftC: L.c, rightX: R.x, rightC: R.c, preview: !!config.preview };
    }
    return { leftX: 2, leftC: 3, rightX: 0, rightC: 11, preview: !!config.preview };
  }

  function buildSVG(lx, lc, rx, rc, groups, op, view){
    view = view || {};
    var expanding = (view.expandN || 0) >= 2;
    var tall = view.splitN >= 2;
    var h = expanding ? 200 : (tall ? 188 : 170);
    var panY = expanding ? 118 : 96;
    var svg = '<svg class="mbs-svg" viewBox="0 0 300 ' + h + '" aria-hidden="true">';
    svg += '<line x1="40" y1="40" x2="260" y2="40" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/>';
    svg += '<circle cx="150" cy="40" r="6" fill="#6d4c41"/>';
    svg += '<polygon points="150,40 132,150 168,150" fill="#a1887f" stroke="#6d4c41" stroke-width="2"/>';
    svg += '<rect x="110" y="150" width="80" height="8" rx="3" fill="#6d4c41"/>';
    if (expanding) {
      svg += panParen(80, panY, view.expandN, view.expandC);
      svg += pan(220, panY, items(rx, rc, 0), { pan: 'R' });
    } else if (tall) {
      svg += panSplit(80, 96, lx, lc, view.splitN);
      svg += panSplit(220, 96, rx, rc, view.splitN);
    } else {
      var leftItems = (groups && groups.length >= 2) ? itemsGrouped(groups, op, lc > 0 ? lc : 0) : itemsWithHoles(lx, lc, view.liftOnes);
      svg += pan(80, 96, leftItems, { pan: 'L' });
      svg += pan(220, 96, items(rx, rc, view.liftOnes), { pan: 'R' });
    }
    svg += '</svg>';
    return svg;
  }

  function render(container, config){
    injectCSS();
    if (!container) return;
    config = config || {};
    var groups = config.leftXGroups;
    var op = config.combineOp || '+';
    var lx = effectiveLeftX(config), lc = n0(config.leftC);
    var rx = n0(config.rightX), rc = n0(config.rightC);
    var equation = eqStr(lx, lc, rx, rc, groups, op);
    var eqHtml = config.hideLabel ? '' : '<div class="mbs-eq">' + equation + '</div>';
    var hint = '';
    if (groups && groups.length >= 2) {
      hint = '<div class="mbs-combine-hint">' + t('先合併同類項，再除係數', '先合并同类项，再除系数', 'Combine like terms first, then divide by the coefficient') + '</div>';
    }
    container.innerHTML = '<div class="mbs-wrap">' + buildSVG(lx, lc, rx, rc, groups, op) + eqHtml + hint + '</div>';
    var wrap = container.querySelector('.mbs-wrap');
    if (wrap) {
      wrap.setAttribute('role', 'img');
      wrap.setAttribute('aria-label', t('平衡天平表示等式 ', '平衡天平表示等式 ', 'Balanced scale showing equation ') + equation);
    }
  }

  /** Interactive solver: same operation on both pans until x is alone. */
  function renderSolver(container, config){
    injectCSS();
    if (!container) return;
    var eventKey = config && config.eventKey;
    var u21Solver = !!(eventKey && String(eventKey).indexOf('u21') === 0);
    var eventUnitId = (config && config.unitId != null) ? config.unitId : (u21Solver ? 21 : 31);
    var eventLabel = (config && config.eventLabel) || (eventUnitId === 21 ? '兩邊天平' : '天平工坊');
    var cfg = normalizeSolverConfig(config);
    var groups0 = cfg.leftXGroups && cfg.leftXGroups.length >= 2 ? cfg.leftXGroups.slice() : null;
    var op0 = cfg.combineOp || '+';
    var expandN0 = cfg.expandN || 0;
    var expandC0 = cfg.expandC || 0;

    function freshState(){
      return {
        lx: cfg.leftX || 1,
        lc: n0(cfg.leftC),
        rc: n0(cfg.rightC),
        groups: groups0 ? groups0.slice() : null,
        op: op0,
        lifted: 0,
        splitN: 0,
        expandN: expandN0,
        expandC: expandC0
      };
    }

    var st = freshState();
    var history = [];
    function resetHistory() {
      history = [{
        op: t('題目', '题目', 'Start'),
        eq: eqStr(st.lx, st.lc, 0, st.rc, st.groups, st.op, st.expandN, st.expandC)
      }];
    }
    resetHistory();
    function pushHistory(opLabel) {
      history.push({
        op: opLabel,
        eq: eqStr(st.lx, st.lc, 0, st.rc, st.groups, st.op, st.expandN, st.expandC)
      });
    }
    function renderTape() {
      var tape = q('[data-mbs-tape]');
      if (!tape) return;
      var html = '';
      for (var i = 0; i < history.length; i++) {
        var prefix = i === 0 ? history[i].op : ('①②③④⑤'.charAt(Math.min(i - 1, 4)) + ' ' + history[i].op);
        html += '<div class="mbs-tape-row"><span class="mbs-tape-op">' + prefix + '</span><span>' + history[i].eq + '</span></div>';
      }
      tape.innerHTML = html;
    }
    function triggerTilt() {
      var svg = wrap.querySelector('.mbs-svg');
      if (!svg) return;
      svg.classList.remove('mbs-tilt');
      void svg.offsetWidth;
      svg.classList.add('mbs-tilt');
    }
    var foundAnnounced = false;
    function announceSolverFound() {
      if (foundAnnounced || !eventKey) return;
      foundAnnounced = true;
      try {
        container.dispatchEvent(new CustomEvent('solved', { bubbles: true, detail: { key: eventKey, action: 'solved' } }));
        container.dispatchEvent(new CustomEvent('done', { bubbles: true, detail: { key: eventKey, action: 'done' } }));
      } catch (eNamed) {}
      try {
        container.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: { action: 'solved' } }));
        container.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: { action: 'done' } }));
        document.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: { action: 'solved' } }));
        document.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: { action: 'done' } }));
      } catch (eKey) {}
      if (window.UnitCommon && typeof UnitCommon.completeInteractiveVisualQuest === 'function') {
        UnitCommon.completeInteractiveVisualQuest(eventKey, {
          label: eventLabel,
          unitId: eventUnitId
        });
      }
    }
    var wrap = document.createElement('div');
    wrap.className = 'mbs-wrap';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', t('天平等式：兩邊同時做一樣的事', '天平等式：两边同时做一样的事', 'Balance equation: do the same to both sides'));
    wrap.innerHTML =
      '<div class="mbs-goal">' + t('目標：讓左邊只剩下 1 個 x（兩邊必須做一樣的事！）', '目标：让左边只剩下 1 个 x（两边必须做一样的事！）', 'Goal: leave just 1 blue x on the left (do the same to both sides!)') + '</div>' +
      '<p class="mbs-cap" data-mbs-cap></p>' +
      '<div data-mbs-scale></div>' +
      '<div class="mbs-hole-tip" data-mbs-hole-tip></div>' +
      '<div class="mbs-eq" data-mbs-eq></div>' +
      '<div class="mbs-tape" data-mbs-tape></div>' +
      '<div class="mbs-log" data-mbs-log></div>' +
      '<div class="mbs-btns" data-mbs-btns></div>';
    container.innerHTML = '';
    container.appendChild(wrap);

    var cap = wrap.querySelector('[data-mbs-cap]');
    if (cap) {
      cap.textContent = cfg.preview
        ? t('明天平一眼（第21單元才解）：2x + 3 = 11 時兩邊同時拿走 3 個砝碼，再平分成 2 份。',
            '明天平一眼（第21单元才解）：2x + 3 = 11 时两边同时拿走 3 个砝码，再平分成 2 份。',
            'Peek at the balance (Unit 21 solves): for 2x + 3 = 11 take 3 weights off both pans together, then share into 2 equal parts.')
        : t('天平兩邊要一樣重。兩邊同時拿走或放上同樣多，或平分成同樣多份。',
            '天平两边要一样重。两边同时拿走或放上同样多，或平分成同样多份。',
            'Both pans stay equal. Take or put the same amount on both sides, or share both sides into the same number of parts.');
    }

    function q(sel){ return wrap.querySelector(sel); }

    function draw(){
      var scale = q('[data-mbs-scale]');
      var eq = q('[data-mbs-eq]');
      var btns = q('[data-mbs-btns]');
      if (!scale || !eq || !btns) return;
      scale.innerHTML = buildSVG(st.lx, st.lc, 0, st.rc, st.groups, st.op, {
        liftOnes: st.lifted,
        splitN: st.splitN,
        expandN: st.expandN,
        expandC: st.expandC
      });
      eq.textContent = eqStr(st.lx, st.lc, 0, st.rc, st.groups, st.op, st.expandN, st.expandC);
      var holeTip = q('[data-mbs-hole-tip]');
      if (holeTip) {
        if (st.lc < 0 && !st.expandN) {
          var miss = -st.lc;
          holeTip.textContent = t(
            '左盤虛線空位＝少了 ' + miss + ' 個 1（− ' + miss + '），兩邊同時放上 ' + miss + ' 個 1 剛好補平！',
            '左盘虚线空位＝少了 ' + miss + ' 个 1（− ' + miss + '），两边同时放上 ' + miss + ' 个 1 刚好补平！',
            'Dashed circles on the left mean ' + miss + ' missing ones (− ' + miss + '). Put ' + miss + ' ones on both pans to fill them!'
          );
          holeTip.className = 'mbs-hole-tip show';
        } else {
          holeTip.textContent = '';
          holeTip.className = 'mbs-hole-tip';
        }
      }
      renderTape();
      btns.innerHTML = '';
      bindTokenTaps();

      if (st.expandN >= 2) {
        addBtn(btns, t('展開括號', '展开括号', 'Expand brackets'), function(){
          var n = st.expandN;
          var c = st.expandC;
          st.expandN = 0;
          st.lx = n;
          st.lc = n * c;
          pushHistory(t('展開括號', '展开括号', 'Expand brackets'));
          setLog(t('展開後：', '展开后：', 'After expanding: ') + n + 'x + ' + (n * c) + ' = ' + st.rc);
          draw();
        });
        addReset(btns);
        return;
      }
      if (st.groups && st.groups.length >= 2) {
        addBtn(btns, t('合併同類項', '合并同类项', 'Combine like terms'), function(){
          st.groups = null;
          pushHistory(t('合併同類項', '合并同类项', 'Combine like terms'));
          setLog(t('合併後：', '合并后：', 'After combining: ') + st.lx + 'x = ' + st.rc);
          draw();
        });
        addReset(btns);
        return;
      }
      if (st.splitN >= 2) {
        var shareX = Math.round(st.lx / st.splitN);
        var shareC = Math.round(st.rc / st.splitN);
        var divBy = st.splitN;
        setLog(t(
          '每份一樣：' + (shareX === 1 ? 'x' : shareX + 'x') + ' 對 ' + shareC + ' 個 1',
          '每份一样：' + (shareX === 1 ? 'x' : shareX + 'x') + ' 对 ' + shareC + ' 个 1',
          'Each share is the same: ' + (shareX === 1 ? 'x' : shareX + 'x') + ' to ' + shareC + ' ones'
        ));
        addBtn(btns, t('看見 x = ' + shareC, '看见 x = ' + shareC, 'See x = ' + shareC), function(){
          st.rc = shareC;
          st.lx = 1;
          st.splitN = 0;
          pushHistory(t('兩邊同時 ÷ ' + divBy, '两边同时 ÷ ' + divBy, 'Both sides ÷ ' + divBy));
          setLog(t('兩邊同時 ÷ ' + divBy + '，左邊只剩 1 個 x！', '两边同时 ÷ ' + divBy + '，左边只剩 1 个 x！', 'Both sides ÷ ' + divBy + ' — just 1 x left!'));
          draw();
        });
        addReset(btns);
        return;
      }
      if (st.lx === 1 && st.lc === 0) {
        var done = document.createElement('div');
        done.className = 'mbs-found';
        done.setAttribute('data-testid', 'mbs-found');
        done.textContent = 'x = ' + st.rc;
        btns.appendChild(done);
        var chk = document.createElement('div');
        chk.className = 'mbs-check';
        if (cfg.preview) {
          chk.textContent = t('打開謎盒驗算：2 × ' + st.rc + ' + 3 = ' + (2 * st.rc + 3),
            '打开谜盒验算：2 × ' + st.rc + ' + 3 = ' + (2 * st.rc + 3),
            'Open the box to check: 2 × ' + st.rc + ' + 3 = ' + (2 * st.rc + 3));
        } else {
          chk.textContent = t('代回：x = ' + st.rc + ' 時兩邊仍然相等。',
            '代回：x = ' + st.rc + ' 时两边仍然相等。',
            'Check: when x = ' + st.rc + ' both sides stay equal.');
        }
        btns.appendChild(chk);
        try { if (window.HKCSFX) HKCSFX.play('fanfare'); } catch(e){}
        announceSolverFound();
        addReset(btns);
        return;
      }
      if (st.lc > 0) {
        addBtn(btns, t('兩邊同時拿走 ' + st.lc + ' 個砝碼', '两边同时拿走 ' + st.lc + ' 个砝码',
          'Take ' + st.lc + ' weights off both pans together'), function(){
          commitRemove();
        });
        addBtn(btns, t('兩邊平分成 ' + Math.max(2, st.lx) + ' 份', '两边平分成 ' + Math.max(2, st.lx) + ' 份',
          'Share both sides into ' + Math.max(2, st.lx) + ' parts'), function(){
          triggerTilt();
          setLog(t('還有黃色砝碼，不能先平分。先兩邊同時拿走。',
            '还有黄色砝码，不能先平分。先两边同时拿走。',
            'Unit weights are still on the pans — do not share yet. Take the same weights off both sides first.'));
        }, true);
      } else if (st.lc < 0) {
        var need = -st.lc;
        addBtn(btns, t('兩邊同時放上 ' + need + ' 個砝碼', '两边同时放上 ' + need + ' 个砝码',
          'Put ' + need + ' weights on both pans together'), function(){
          commitAdd();
        });
        addBtn(btns, t('兩邊平分成 ' + Math.max(2, st.lx) + ' 份', '两边平分成 ' + Math.max(2, st.lx) + ' 份',
          'Share both sides into ' + Math.max(2, st.lx) + ' parts'), function(){
          triggerTilt();
          setLog(t('左邊還欠砝碼，不能先平分。先兩邊同時放上。',
            '左边还欠砝码，不能先平分。先两边同时放上。',
            'The left pan still owes unit weights — do not share yet. Put the same weights on both sides first.'));
        }, true);
      } else if (st.lx > 1) {
        addBtn(btns, t('兩邊平分成 ' + st.lx + ' 份', '两边平分成 ' + st.lx + ' 份',
          'Share both sides into ' + st.lx + ' equal parts'), function(){
          beginSplit();
        });
      }
      addReset(btns);
    }

    function commitRemove(){
      var n = st.lc;
      st.rc -= n;
      st.lc = 0;
      st.lifted = 0;
      pushHistory(t('兩邊同時 − ' + n, '两边同时 − ' + n, 'Both sides − ' + n));
      setLog(t('兩邊同時拿走 ' + n + ' 個 1，天平仍然平衡。',
        '两边同时拿走 ' + n + ' 个 1，天平仍然平衡。',
        'Took ' + n + ' ones off both pans together — the scale stays balanced.'));
      draw();
    }

    function commitAdd(){
      var n = -st.lc;
      st.rc += n;
      st.lc = 0;
      st.lifted = 0;
      pushHistory(t('兩邊同時 + ' + n, '两边同时 + ' + n, 'Both sides + ' + n));
      setLog(t('兩邊同時放上 ' + n + ' 個 1，天平仍然平衡。',
        '两边同时放上 ' + n + ' 个 1，天平仍然平衡。',
        'Put ' + n + ' ones on both pans together — the scale stays balanced.'));
      draw();
    }

    function beginSplit(){
      var n = st.lx;
      if (n <= 1) return;
      if (st.rc % n !== 0) {
        st.rc = Math.round(st.rc / n);
        st.lx = 1;
        pushHistory(t('兩邊同時 ÷ ' + n, '两边同时 ÷ ' + n, 'Both sides ÷ ' + n));
        setLog(t('兩邊 ÷ ' + n, '两边 ÷ ' + n, 'Both sides ÷ ' + n));
        draw();
        return;
      }
      st.splitN = n;
      draw();
    }

    function bindTokenTaps(){
      var ones = wrap.querySelectorAll('.mbs-one[data-hit="1"]');
      if (!ones || !ones.length || st.lc <= 0 || st.splitN || st.expandN) return;
      var i;
      for (i = 0; i < ones.length; i++) {
        ones[i].addEventListener('click', function(){
          if (st.lc <= 0) return;
          st.lifted = Math.min(st.lc, (st.lifted || 0) + 1);
          if (st.lifted >= st.lc) {
            commitRemove();
            return;
          }
          setLog(t('兩邊各抬起 ' + st.lifted + ' / ' + st.lc + ' 個砝碼（必須兩邊一起）。',
            '两边各抬起 ' + st.lifted + ' / ' + st.lc + ' 个砝码（必须两边一起）。',
            'Lifted ' + st.lifted + ' / ' + st.lc + ' weights on each pan (both sides together).'));
          draw();
        });
      }
      var xs = wrap.querySelectorAll('.mbs-x');
      for (i = 0; i < xs.length; i++) {
        xs[i].addEventListener('click', function(){
          if (st.lc > 0) {
            setLog(cfg.preview
              ? t('這是還沒打開的謎盒。先拿走兩邊的黃色砝碼（數字 1）。',
                  '这是还没打开的谜盒。先拿走两边的黄色砝码（数字 1）。',
                  'That is a mystery box still closed. Take the yellow unit weights (the 1s) off both pans first.')
              : t('這是 x。先兩邊同時拿走黃色砝碼（數字 1）。',
                  '这是 x。先两边同时拿走黄色砝码（数字 1）。',
                  'That is x. Take the yellow unit weights (the 1s) off both pans first.'));
          } else if (st.lc < 0) {
            setLog(t('這是 x。左邊還欠砝碼，先兩邊同時放上。',
              '这是 x。左边还欠砝码，先两边同时放上。',
              'That is x. The left pan still owes weights — put the same on both sides first.'));
          }
        });
      }
    }

    function setLog(msg){
      var el = q('[data-mbs-log]');
      if (el) el.textContent = msg || '';
    }
    function addBtn(parent, label, fn, secondary){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = secondary ? 'btn-secondary' : 'btn-primary';
      b.textContent = label;
      b.onclick = fn;
      parent.appendChild(b);
    }
    function addReset(parent){
      addBtn(parent, t('重新開始', '重新开始', 'Start again'), function(){
        st = freshState();
        resetHistory();
        foundAnnounced = false;
        setLog('');
        draw();
      }, true);
    }
    draw();
    function relocalizeChrome() {
      renderSolver(container, config);
    }
    if (!container._mbsLangBound) {
      container._mbsLangBound = true;
      if (window.HKCi18n && HKCi18n.bindWrittenLang) HKCi18n.bindWrittenLang(container, relocalizeChrome);
      else {
        try { document.addEventListener('writtenLangRelocalize', relocalizeChrome); } catch (eB) {}
      }
    }
  }

  return {
    render: render,
    renderSolver: renderSolver,
    effectiveLeftX: effectiveLeftX,
    parseExpr: parseExpr,
    normalizeSolverConfig: normalizeSolverConfig
  };
})();
