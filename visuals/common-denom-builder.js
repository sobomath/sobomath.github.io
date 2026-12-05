/**
 * common-denom-builder.js — 通分烘焙坊：對齊烤盤（5N2）。
 *
 * 以烤盤格數、分數條與碗中份數建立異分母加減的通分流程。
 */
window.MathCommonDenomBuilder = (function () {
  'use strict';
  function isSC() {
    try {
      if (window.HKCi18n && HKCi18n.isSC) return !!HKCi18n.isSC();
      if (window.UnitCommon && UnitCommon.isSC) return UnitCommon.isSC();
      var v = String(localStorage.getItem('lang') || '').toLowerCase();
      return v === 'sc' || v === 'cn' || v === 'zh-cn' || v === 'zh-hans';
    } catch (e) {
      return false;
    }
  }
  function isEN() {
    try {
      if (window.HKCi18n && HKCi18n.isEN) return !!HKCi18n.isEN();
      if (window.UnitCommon && UnitCommon.isEN) return !!UnitCommon.isEN();
      var v = String(localStorage.getItem('lang') || '').toLowerCase();
      return v === 'en' || v.indexOf('en-') === 0;
    } catch (e) {
      return false;
    }
  }

  function resolveRoot(root) {
    if (!root) return null;
    if (typeof root === 'string') return document.getElementById(root);
    return root;
  }
  function core() {
    return window.MathBakeryCore || null;
  }
  function injectCSS() {
    if (document.getElementById('mathCommonDenomBuilderCSS')) return;
    var css = document.createElement('style');
    css.id = 'mathCommonDenomBuilderCSS';
    css.textContent =
      '.cdb-mount{--brand:#0f766e;--copper:#c45c26;--ok:#2e7d32;--ink:#123b38;margin:12px 0;padding:13px;border-radius:16px;background:linear-gradient(155deg,rgba(15,118,110,.13),rgba(255,248,225,.86));border:1.5px solid rgba(15,118,110,.30);box-shadow:0 6px 18px rgba(15,118,110,.08)}' +
      '.cdb-title{font-weight:900;color:var(--ink);font-size:1rem;margin-bottom:5px}' +
      '.cdb-ctx{font-size:.88rem;font-weight:800;color:#6a4327;line-height:1.45;margin-bottom:8px}' +
      '.cdb-bars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:8px 0}' +
      '.cdb-card{background:rgba(255,255,255,.78);border:1.5px solid #a7d8d2;border-radius:14px;padding:9px}' +
      '.cdb-label{font-weight:900;color:var(--ink);font-size:.86rem;margin-bottom:6px;display:flex;justify-content:space-between;gap:8px;align-items:center}' +
      '.cdb-bonus{font-size:.72rem;color:#fff;background:var(--copper);border-radius:999px;padding:2px 8px;white-space:nowrap}' +
      '.cdb-bar{display:grid;grid-template-columns:repeat(var(--den),1fr);gap:2px;height:34px;background:#e0f2f1;border:2px solid var(--brand);border-radius:11px;padding:3px;overflow:hidden}' +
      '.cdb-seg{border-radius:6px;background:#fffdf2;border:1px solid rgba(15,118,110,.20)}' +
      '.cdb-seg.fill{background:linear-gradient(180deg,#f6c177,#f2a65a);border-color:rgba(196,92,38,.35)}' +
      '.cdb-eq{font-size:.8rem;font-weight:800;color:#546e64;margin-top:5px;text-align:center}' +
      '.cdb-phase{font-weight:900;color:var(--brand);text-align:center;min-height:1.4em;margin:8px 0}' +
      '.cdb-picks,.cdb-controls,.cdb-packs,.cdb-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0}' +
      '.cdb-btn{min-height:44px;min-width:44px;padding:10px 13px;border-radius:12px;border:2px solid #8fcac4;background:#fff;font-weight:900;color:var(--ink);cursor:pointer}' +
      '.cdb-btn:hover:not(:disabled){border-color:var(--brand);background:#e0f7f5}' +
      '.cdb-btn.sel{border-color:var(--brand);background:#ccfbf1;box-shadow:0 0 0 3px rgba(15,118,110,.15)}' +
      '.cdb-btn.ok{border-color:#66bb6a;background:#e8f5e9;color:#1b5e20}' +
      '.cdb-btn.bad{animation:cdb-shake .36s;border-color:#ef9a9a;background:#ffebee;color:#b71c1c}' +
      '.cdb-btn:disabled{opacity:.5;cursor:default}' +
      '.cdb-bowl{display:none;background:rgba(255,255,255,.72);border:1.5px dashed #7bbfb8;border-radius:14px;padding:10px;margin:8px auto;max-width:430px;text-align:center}' +
      '.cdb-bowl.show{display:block}' +
      '.cdb-counter{font-size:1.25rem;font-weight:900;color:var(--copper);margin:4px 0;font-variant-numeric:tabular-nums}' +
      '.cdb-mini{font-size:.82rem;font-weight:800;color:#546e64;line-height:1.45}' +
      '.cdb-msg{text-align:center;font-weight:850;color:var(--ink);line-height:1.45;min-height:1.5em;margin:8px 0}' +
      '.cdb-msg.ok{color:var(--ok)}.cdb-msg.bad{color:#c62828}' +
      '.cdb-done{display:none;text-align:center;font-weight:900;color:#0f766e;background:#dff7ed;border:1.5px solid #66bb6a;border-radius:14px;padding:11px;margin:8px 0}' +
      '.cdb-done.show{display:block;animation:cdb-pop .36s ease}' +
      '@keyframes cdb-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}' +
      '@keyframes cdb-pop{0%{transform:scale(.94);opacity:0}100%{transform:scale(1);opacity:1}}' +
      '@media (max-width:520px){.cdb-bars{grid-template-columns:1fr}.cdb-bar{height:31px}.cdb-btn{min-height:44px;min-width:44px;padding:9px 11px}}' +
      '@media (prefers-reduced-motion:reduce){.cdb-btn.bad,.cdb-done.show{animation:none}}';
    document.head.appendChild(css);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }
  function fire(root, eventKey, action, detail) {
    detail = detail || {};
    detail.action = action;
    try {
      root.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: detail }));
    } catch (e0) {}
    try {
      document.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: detail }));
    } catch (eDoc) {}
    try {
      if (window.EventTracker) EventTracker.log(eventKey, detail);
    } catch (e1) {}
  }
  function mount(opts) {
    injectCSS();
    opts = opts || {};
    var root = resolveRoot(opts.root);
    var C = core();
    if (!root || !C) return null;
    function t(zh, sc2, en) {
      if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc2, en);
      if (window.UnitCommon && UnitCommon.t) return UnitCommon.t(zh, sc2, en);
      try { if (isEN()) return (en != null && en !== '') ? en : zh; } catch (e) {}
      try { if (isSC()) return (sc2 != null && sc2 !== '') ? sc2 : zh; } catch (e2) {}
      return zh;
    }
    function currentCtx() {
      if (isEN()) return opts.ctxEn || opts.ctxTc || opts.ctxSc;
      if (isSC()) return opts.ctxSc || opts.ctxTc;
      return opts.ctxTc || opts.ctxSc;
    }
    function num(v, def) {
      v = Math.floor(Number(v));
      return isFinite(v) ? v : def;
    }
    function frac(n, d) { return n + '/' + d; }

    var aN = Math.max(0, num(opts.aNum, 1));
    var aD = Math.max(1, num(opts.aDen, 2));
    var bN = Math.max(0, num(opts.bNum, 1));
    var bD = Math.max(1, num(opts.bDen, 3));
    var op = opts.op === '-' ? '-' : '+';
    var base = C.compute(aN, aD, bN, bD, op);
    if (!base) return null;
    var eventKey = opts.eventKey || 'common-denom-builder';
    var ctx = currentCtx();
    if (!ctx) ctx = frac(aN, aD) + ' ' + op + ' ' + frac(bN, bD);
    var choices = C.suggestChoices(aD, bD);
    var phase = 'pick';
    var chosen = null;
    var calc = null;
    var addA = 0;
    var addB = 0;
    var bowl = 0;
    var removed = 0;
    var done = false;
    root.classList.add('cdb-mount');
    root.setAttribute('data-ad-interactive', 'common-denom-builder');
    root.setAttribute('data-cpa-skill', '5N2');
    root.innerHTML =
      '<div class="cdb-title">' + t('通分烘焙坊：對齊烤盤', '通分烘焙坊：对齐烤盘', 'Common-denominator bakery: align the trays') + '</div>' +
      '<div class="cdb-ctx">' + esc(ctx) + '</div>' +
      '<div class="cdb-bars" data-cdb="bars"></div>' +
      '<div class="cdb-phase" data-cdb="phase"></div>' +
      '<div class="cdb-picks" data-cdb="picks" role="group"></div>' +
      '<div class="cdb-bowl" data-cdb="bowl"></div>' +
      '<div class="cdb-done" data-cdb="done"></div>' +
      '<div class="cdb-msg" data-cdb="msg"></div>' +
      '<div class="cdb-actions"><button type="button" class="btn-secondary" data-cdb="reset">' +
        t('重新開始', '重新开始', 'Start again') + '</button></div>';

    var barsEl = root.querySelector('[data-cdb="bars"]');
    var phaseEl = root.querySelector('[data-cdb="phase"]');
    var picksEl = root.querySelector('[data-cdb="picks"]');
    var bowlEl = root.querySelector('[data-cdb="bowl"]');
    var doneEl = root.querySelector('[data-cdb="done"]');
    var msgEl = root.querySelector('[data-cdb="msg"]');
    var resetBtn = root.querySelector('[data-cdb="reset"]');
    function setMsg(text, cls) {
      msgEl.className = 'cdb-msg' + (cls ? ' ' + cls : '');
      msgEl.textContent = text || '';
    }
    function makeCalc(common) {
      var aEq = C.toEquiv(aN, aD, common);
      var bEq = C.toEquiv(bN, bD, common);
      if (!aEq || !bEq) return null;
      var resultN = op === '+' ? aEq.n + bEq.n : aEq.n - bEq.n;
      if (op === '-' && resultN < 0) return null;
      return {
        common: common,
        aEq: aEq,
        bEq: bEq,
        resultN: resultN,
        resultD: common,
        simplified: C.simplify(resultN, common)
      };
    }
    function barCard(name, n, d, eq) {
      var den = eq ? eq.d : d;
      var fill = Math.max(0, Math.min(eq ? eq.n : n, den));
      var segs = '';
      for (var i = 0; i < den; i++) {
        segs += '<div class="cdb-seg' + (i < fill ? ' fill' : '') + '"></div>';
      }
      var label = name + ' ' + frac(n, d);
      var eqText = eq ? frac(n, d) + ' = ' + frac(eq.n, eq.d) : t('目前切成 ', '目前切成 ', 'Now cut into ' ) + d + t(' 格', ' 格', ' parts');
      var bonus = chosen === base.common && eq ? '<span class="cdb-bonus">' + t('刀數最少', '刀数最少', 'Fewest cuts') + '</span>' : '';
      return '<div class="cdb-card"><div class="cdb-label"><span>' + label + '</span>' + bonus +
        '</div><div class="cdb-bar" style="--den:' + den + '">' + segs +
        '</div><div class="cdb-eq">' + eqText + '</div></div>';
    }
    function renderBars() {
      barsEl.innerHTML = barCard('A', aN, aD, calc && calc.aEq) + barCard('B', bN, bD, calc && calc.bEq);
    }
    function renderPicks() {
      var html = '';
      for (var i = 0; i < choices.length; i++) {
        var v = choices[i];
        var cls = 'cdb-btn' + (chosen === v ? ' sel' : '');
        var bonus = chosen === v && v === base.common ? ' <span class="cdb-bonus">' + t('刀數最少', '刀数最少', 'Fewest cuts') + '</span>' : '';
        html += '<button type="button" class="' + cls + '" data-cdb-den="' + v + '"' +
          (phase !== 'pick' ? ' disabled' : '') + '>' + v + t(' 格', ' 格', ' parts') + bonus + '</button>';
      }
      picksEl.innerHTML = html;
    }
    function packChoices() {
      var simp = calc.simplified;
      var out = [];
      function add(n, d) {
        if (n < 0 || d < 1) return;
        var key = n + '/' + d;
        for (var i = 0; i < out.length; i++) if (out[i].key === key) return;
        out.push({ n: n, d: d, key: key });
      }
      add(simp.n, simp.d);
      add(calc.resultN, calc.resultD);
      var g = C.gcd(calc.resultN, calc.resultD);
      if (g > 2 && calc.resultN % 2 === 0 && calc.resultD % 2 === 0) add(calc.resultN / 2, calc.resultD / 2);
      add(simp.n, calc.resultD);
      return out.slice(0, 3);
    }
    function finishDone() {
      phase = 'done';
      done = true;
      doneEl.textContent = t('出爐完成！答案是 ', '出炉完成！答案是 ', 'Done! The answer is ') +
        frac(calc.simplified.n, calc.simplified.d) + (isEN() ? '.' : '。');
      doneEl.classList.add('show');
      setMsg(t('已完成通分、運算與最簡整理。', '已完成通分、运算与最简整理。', 'Common denominator, calculation and simplest form — all done.'), 'ok');
      fire(root, eventKey, 'done', {
        denominator: chosen,
        result: { n: calc.resultN, d: calc.resultD },
        simplified: calc.simplified
      });
      render();
    }
    function afterPieces() {
      var s = calc.simplified;
      if (s.n === calc.resultN && s.d === calc.resultD) {
        finishDone();
      } else {
        phase = 'simplify';
        setMsg(t('還可以收進最簡盒，請選正確包裝。', '还可以收进最简盒，请选正确包装。', 'Simplify further — pick the correct box.'));
        render();
      }
    }
    function renderBowl() {
      if (!calc || phase === 'pick') {
        bowlEl.className = 'cdb-bowl';
        bowlEl.innerHTML = '';
        return;
      }
      bowlEl.className = 'cdb-bowl show';
      var html = '';
      if (phase === 'pieces') {
        if (op === '+') {
          bowl = addA + addB;
          html += '<div class="cdb-mini">' + t('拼進碗：把 A 和 B 的份數逐塊放入。', '拼进碗：把 A 和 B 的份数逐块放入。', 'Into the bowl: add A and B piece by piece.') + '</div>' +
            '<div class="cdb-counter">' + t('碗中：', '碗中：', 'In bowl: ') + frac(bowl, chosen) + ' / ' + frac(calc.resultN, chosen) + '</div>' +
            '<div class="cdb-mini">A ' + addA + '/' + calc.aEq.n + ' · B ' + addB + '/' + calc.bEq.n + '</div>' +
            '<div class="cdb-controls"><button type="button" class="cdb-btn" data-cdb-piece="A"' + (addA >= calc.aEq.n ? ' disabled' : '') + '>' + t('+一塊A', '+一块A', '+1 piece A') + '</button>' +
            '<button type="button" class="cdb-btn" data-cdb-piece="B"' + (addB >= calc.bEq.n ? ' disabled' : '') + '>' + t('+一塊B', '+一块B', '+1 piece B') + '</button>' +
            '<button type="button" class="cdb-btn ok" data-cdb-confirm' + (bowl === calc.resultN ? '' : ' disabled') + '>' + t('確認', '确认', 'Confirm') + '</button></div>';
        } else {
          bowl = calc.aEq.n - removed;
          html += '<div class="cdb-mini">' + t('拼進碗：先放 A，再拿走 B 的份數。', '拼进碗：先放 A，再拿走 B 的份数。', 'Into the bowl: place A, then remove B\'s pieces.') + '</div>' +
            '<div class="cdb-counter">' + t('剩下：', '剩下：', 'Left: ') + frac(bowl, chosen) + ' / ' + frac(calc.resultN, chosen) + '</div>' +
            '<div class="cdb-mini">' + t('已拿走 ', '已拿走 ', 'Removed ' ) + removed + '/' + calc.bEq.n + '</div>' +
            '<div class="cdb-controls"><button type="button" class="cdb-btn" data-cdb-piece="take"' + (removed >= calc.bEq.n ? ' disabled' : '') + '>' + t('拿走一塊', '拿走一块', 'Remove one piece') + '</button>' +
            '<button type="button" class="cdb-btn ok" data-cdb-confirm' + (bowl === calc.resultN ? '' : ' disabled') + '>' + t('確認', '确认', 'Confirm') + '</button></div>';
        }
      } else if (phase === 'simplify') {
        var packs = packChoices();
        html += '<div class="cdb-mini">' + t('收進最簡盒：', '收进最简盒：', 'Simplest form box: ') + frac(calc.resultN, calc.resultD) + '</div><div class="cdb-packs">';
        for (var i = 0; i < packs.length; i++) {
          html += '<button type="button" class="cdb-btn" data-cdb-pack="' + packs[i].key + '">' + packs[i].key + '</button>';
        }
        html += '</div>';
      } else {
        html += '<div class="cdb-counter">' + frac(calc.simplified.n, calc.simplified.d) + '</div>';
      }
      bowlEl.innerHTML = html;
    }
    function render() {
      renderBars();
      renderPicks();
      renderBowl();
      if (phase === 'pick') phaseEl.textContent = t('先選兩邊都切得齊的烤盤格數。', '先选两边都切得齐的烤盘格数。', 'Pick a tray size that divides both sides evenly.');
      if (phase === 'pieces') phaseEl.textContent = t('烤盤已對齊，現在把份數拼進碗。', '烤盘已对齐，现在把份数拼进碗。', 'Trays aligned — now combine the pieces in the bowl.');
      if (phase === 'simplify') phaseEl.textContent = t('最後收進最簡盒。', '最后收进最简盒。', 'Finally, pack into the simplest-form box.');
      if (phase === 'done') phaseEl.textContent = t('完成', '完成', 'Done');
    }
    function pickDen(btn, den) {
      if (phase !== 'pick') return;
      fire(root, eventKey, 'pick-den', { denominator: den });
      if (!C.isCommonMultiple(aD, bD, den)) {
        btn.classList.remove('bad');
        void btn.offsetWidth;
        btn.classList.add('bad');
        setMsg(t('這個格數切不齊兩邊', '这个格数切不齐两边', 'This size does not divide both sides evenly'), 'bad');
        fire(root, eventKey, 'den-wrong', { denominator: den });
        return;
      }
      chosen = den;
      calc = makeCalc(den);
      phase = 'pieces';
      addA = 0;
      addB = 0;
      removed = 0;
      bowl = op === '+' ? 0 : calc.aEq.n;
      setMsg(den === base.common
        ? t('選到最少刀數！兩邊都已重切。', '选到最少刀数！两边都已重切。', 'Fewest cuts! Both sides re-sliced.')
        : t('可以切齊！雖然不是最少刀數，也能先通分。', '可以切齐！虽然不是最少刀数，也能先通分。', 'It works — not the fewest cuts, but you can find a common denominator.'), 'ok');
      fire(root, eventKey, 'den-ok', { denominator: den, lcm: base.common, aEq: calc.aEq, bEq: calc.bEq });
      render();
    }
    picksEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-cdb-den]') : null;
      if (!btn) return;
      pickDen(btn, Number(btn.getAttribute('data-cdb-den')));
    });
    bowlEl.addEventListener('click', function (ev) {
      var piece = ev.target.closest ? ev.target.closest('[data-cdb-piece]') : null;
      if (piece && phase === 'pieces') {
        var src = piece.getAttribute('data-cdb-piece');
        if (src === 'A' && addA < calc.aEq.n) addA++;
        if (src === 'B' && addB < calc.bEq.n) addB++;
        if (src === 'take' && removed < calc.bEq.n) removed++;
        bowl = op === '+' ? addA + addB : calc.aEq.n - removed;
        fire(root, eventKey, 'piece', { source: src, bowl: bowl, denominator: chosen });
        render();
        return;
      }
      if (ev.target.closest && ev.target.closest('[data-cdb-confirm]') && phase === 'pieces') {
        if (bowl === calc.resultN) afterPieces();
        return;
      }
      var pack = ev.target.closest ? ev.target.closest('[data-cdb-pack]') : null;
      if (pack && phase === 'simplify') {
        var key = pack.getAttribute('data-cdb-pack');
        var correct = frac(calc.simplified.n, calc.simplified.d);
        if (key === correct) finishDone();
        else {
          pack.classList.remove('bad');
          void pack.offsetWidth;
          pack.classList.add('bad');
          setMsg(t('這個盒子不是最簡答案。', '这个盒子不是最简答案。', 'That box is not in simplest form.'), 'bad');
        }
      }
    });
    function reset(silent) {
      phase = 'pick';
      chosen = null;
      calc = null;
      addA = 0;
      addB = 0;
      bowl = 0;
      removed = 0;
      done = false;
      doneEl.classList.remove('show');
      doneEl.textContent = '';
      setMsg(t('請挑選共同烤盤格數。', '请挑选共同烤盘格数。', 'Pick a common tray size.'));
      render();
      if (!silent) fire(root, eventKey, 'reset', {});
    }
    resetBtn.addEventListener('click', function () { reset(false); });
    function relocalizeChrome() {
      ctx = currentCtx() || (frac(aN, aD) + ' ' + op + ' ' + frac(bN, bD));
      var title = root.querySelector('.cdb-title');
      if (title) title.textContent = t('通分烘焙坊：對齊烤盤', '通分烘焙坊：对齐烤盘', 'Common-denominator bakery: align the trays');
      var ctxEl = root.querySelector('.cdb-ctx');
      if (ctxEl) ctxEl.textContent = ctx;
      if (resetBtn) resetBtn.textContent = t('重新開始', '重新开始', 'Start again');
      if (done && calc) {
        doneEl.textContent = t('出爐完成！答案是 ', '出炉完成！答案是 ', 'Done! The answer is ') +
          frac(calc.simplified.n, calc.simplified.d) + (isEN() ? '.' : '。');
      }
      render();
    }
    reset(true);
    fire(root, eventKey, 'mount', { a: { n: aN, d: aD }, b: { n: bN, d: bD }, op: op, lcm: base.common });
    if (window.HKCi18n && HKCi18n.bindWrittenLang) HKCi18n.bindWrittenLang(root, relocalizeChrome);
    else {
      try { document.addEventListener('writtenLangRelocalize', relocalizeChrome); } catch (eB) {}
    }
    return {
      reset: reset,
      el: root,
      relocalize: relocalizeChrome,
      getState: function () {
        return { phase: phase, denominator: chosen, done: done, result: calc ? calc.simplified : null };
      }
    };
  }
  return { mount: mount, injectCSS: injectCSS };
})();
