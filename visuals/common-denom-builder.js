/* common-denom-builder.js — 通分互動圖解：Phase 0 尺規碰撞 + 切齊同分母 + onDone (5N2 ES5) */
window.MathCommonDenomBuilder = (function () {
 'use strict';
 function core() { return window.MathBakeryCore || null; }
 function isSC() { var c = core(); return c ? c.isSC() : false; }
 function isEN() { var c = core(); return c ? c.isEN() : false; }
 function resolveRoot(r) { var c = core(); return c ? c.resolveRoot(r) : (typeof r === 'string' ? document.getElementById(r) : r); }
 function esc(s) { var c = core(); return c ? c.esc(s) : String(s == null ? '' : s); }
 function fire(r, k, a, d) { var c = core(); if (c) c.fire(r, k, a, d); }
 function sfx(k, h) { var c = core(); if (c && c.sfx) c.sfx(k, h); else if (window.HKCSFX && HKCSFX.play) try { HKCSFX.play(k); } catch (e) {} }
 var BONUS_ADD = [[1, 2, 2, 5], [1, 3, 1, 4], [1, 4, 1, 6], [3, 8, 1, 4], [2, 3, 1, 6]];
 var BONUS_SUB = [[5, 6, 1, 4], [3, 4, 1, 3], [7, 8, 1, 2], [4, 5, 1, 2], [2, 3, 1, 4]];
 function injectCSS() {
  var c = core(); if (!c) return;
  c.injectCSS('mathCommonDenomBuilderCSS',
  '.cdb-mount{--brand:#1565c0;--a:#1976d2;--b:#00897b;--copper:#0d47a1;--ok:#2e7d32;--ink:#143a57;margin:12px 0;padding:12px;border-radius:16px;background:linear-gradient(155deg,#eef7fd,#f7fbff);border:1.5px solid #bbdefb;box-shadow:0 6px 18px rgba(21,101,192,.08)}' +
  '.cdb-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}.cdb-title{font-weight:900;color:var(--ink);font-size:.96rem}' +
  '.cdb-ctx{font-size:.85rem;font-weight:900;color:#0d47a1;padding:3px 10px;border-radius:999px;background:#e3f2fd;border:1px solid #90caf9}' +
  '.cdb-steps{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:7px 0 9px}.cdb-step{font-size:.75rem;font-weight:800;padding:4px 9px;border-radius:999px;background:#fff;color:#486581;border:1.5px solid #cfe3f5}' +
  '.cdb-step.now{background:#1565c0;color:#fff;border-color:#1565c0}.cdb-step.past{background:#e8f5e9;color:#1b5e20;border-color:#81c784}' +
  '.cdb-clash{background:#fff8f8;border:1.5px dashed #ef9a9a;border-radius:12px;padding:7px 9px;margin:6px 0 8px;text-align:center}.cdb-clash.hit{border-style:solid;border-color:#d32f2f;background:#ffebee}' +
  '.cdb-cbars{display:flex;flex-direction:column;gap:4px;max-width:296px;margin:5px auto}.cdb-ctrk{height:18px;border-radius:6px;background:#fff;border:1.5px solid #90a4ae;overflow:hidden;display:flex}' +
  '.cdb-cc{flex:1;border-right:1.5px solid #c62828;box-sizing:border-box}.cdb-cc:last-child{border-right:none}.cdb-cc.fa{background:rgba(25,118,210,.78)}.cdb-cc.fb{background:rgba(0,137,123,.78)}' +
  '.cdb-ct{font-size:.78rem;font-weight:900;color:#b71c1c;margin-top:4px;line-height:1.38}' +
  '.cdb-bars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:8px 0}.cdb-card{background:#fff;border:1.5px solid #cfe3f5;border-radius:13px;padding:8px}' +
  '.cdb-label{font-weight:900;color:var(--ink);font-size:.84rem;margin-bottom:5px;display:flex;justify-content:space-between;gap:6px;align-items:center}' +
  '.cdb-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:middle}.cdb-dot.a{background:var(--a)}.cdb-dot.b{background:var(--b)}' +
  '.cdb-bonus{font-size:.73rem;color:#fff;background:var(--copper);border-radius:999px;padding:2px 7px;white-space:nowrap}' +
  '.cdb-bar{display:grid;grid-template-columns:repeat(var(--den),1fr);gap:2px;height:33px;background:#e3f2fd;border:2px solid var(--brand);border-radius:10px;padding:3px;overflow:hidden}' +
  '.cdb-seg{border-radius:4px;background:#f8fbff;border:1px solid rgba(21,101,192,.18);transition:background .2s,opacity .2s}' +
  '.cdb-seg.fill-a{background:linear-gradient(180deg,#42a5f5,#1565c0);border-color:#0d47a1}.cdb-seg.fill-b{background:linear-gradient(180deg,#26a69a,#00897b);border-color:#00695c}' +
  '.cdb-seg.taken{background:repeating-linear-gradient(45deg,rgba(25,118,210,.16),rgba(25,118,210,.16) 4px,#fff 4px,#fff 8px);border:1.5px dashed #d32f2f;opacity:.78}' +
  '.cdb-seg.orig-cut{border-left:2.5px solid #0d2137;border-top-left-radius:1px;border-bottom-left-radius:1px}.cdb-eq{font-size:.8rem;font-weight:850;color:#2c4a6b;margin-top:5px;text-align:center}' +
  '.cdb-phase{font-weight:900;color:var(--ink);text-align:center;font-size:.88rem;line-height:1.42;margin:8px 0 5px}' +
  '.cdb-picks,.cdb-controls,.cdb-packs,.cdb-actions{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin:7px 0}' +
  '.cdb-btn{min-height:44px;min-width:54px;padding:9px 12px;border-radius:12px;border:2px solid #90caf9;background:#fff;font-weight:900;color:var(--ink);cursor:pointer;font-family:inherit;font-size:.86rem}' +
  '.cdb-btn:hover:not(:disabled){border-color:var(--brand);background:#e3f2fd}.cdb-btn.sel{border-color:var(--brand);background:#bbdefb;box-shadow:0 0 0 3px rgba(21,101,192,.16)}' +
  '.cdb-btn.btn-a{border-color:#1976d2;background:#e3f2fd;color:#0d47a1}.cdb-btn.btn-b{border-color:#00897b;background:#e0f2f1;color:#004d40}' +
  '.cdb-btn.ok{border-color:#2e7d32;background:linear-gradient(135deg,#43a047,#2e7d32);color:#fff}.cdb-btn.bad{animation:cdb-shake .36s;border-color:#ef9a9a;background:#ffebee;color:#b71c1c}.cdb-btn:disabled{opacity:.48;cursor:default}' +
  '.cdb-hint-row{text-align:center;margin:4px 0 5px}.cdb-hint-btn{min-height:44px;padding:8px 14px;border-radius:999px;border:1.5px dashed #64b5f6;background:#f5faff;color:#0d47a1;font-weight:800;font-size:.8rem;cursor:pointer;font-family:inherit}' +
  '.cdb-hint-box{display:none;margin:5px auto 4px;max-width:440px;padding:8px 11px;border-radius:11px;background:#eef6ff;border:1.5px solid #90caf9;color:#143a57;font-size:.8rem;font-weight:800;line-height:1.5;text-align:left}.cdb-hint-box.show{display:block}' +
  '.cdb-bowl{display:none;background:#fff;border:2px solid #90caf9;border-radius:13px;padding:10px;margin:8px auto;max-width:460px;text-align:center}.cdb-bowl.show{display:block}' +
  '.cdb-merge-wrap{display:flex;flex-direction:column;gap:5px;margin:7px 0}.cdb-merge-bar{height:36px}' +
  '.cdb-live-eq{margin:7px 0 4px;padding:6px 9px;border-radius:9px;background:#eef6ff;border:1.5px solid #bbdefb;font-size:.96rem;font-weight:900;color:var(--ink);font-variant-numeric:tabular-nums}' +
  '.cdb-live-eq .ca{color:#1565c0}.cdb-live-eq .cb{color:#00796b}.cdb-live-eq .cr{color:#0d47a1}.cdb-mini{font-size:.82rem;font-weight:800;color:#2c4a6b;line-height:1.42}' +
  '.cdb-msg{text-align:center;font-weight:850;color:var(--ink);font-size:.84rem;line-height:1.45;min-height:1.35em;margin:6px 0 4px}.cdb-msg.ok{color:var(--ok)}.cdb-msg.bad{color:#c62828;background:#fff5f5;border:1px solid #ffcdd2;border-radius:10px;padding:6px 9px}' +
  '.cdb-done{display:none;text-align:center;font-weight:900;color:#1b5e20;background:#e8f5e9;border:1.5px solid #66bb6a;border-radius:13px;padding:9px;margin:7px 0;line-height:1.48}.cdb-done.show{display:block;animation:cdb-pop .36s ease}' +
  '@keyframes cdb-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes cdb-pop{0%{transform:scale(.94);opacity:0}100%{transform:scale(1);opacity:1}}' +
  '@media (max-width:520px){.cdb-bars{grid-template-columns:1fr}.cdb-bar{height:31px}.cdb-btn{min-height:44px;min-width:50px;padding:9px 10px}}@media (prefers-reduced-motion:reduce){.cdb-btn.bad,.cdb-done.show{animation:none}}');
 }
 function mount(opts) {
  injectCSS(); opts = opts || {};
  var root = resolveRoot(opts.root), C = core();
  if (!root || !C) return null;
  function t(zh, sc2, en) { return C && C.t ? C.t(zh, sc2, en) : (window.HKCi18n ? HKCi18n.t(zh, sc2, en) : zh); }
  function curCtx() { if (isEN()) return opts.ctxEn || opts.ctxTc || opts.ctxSc; if (isSC()) return opts.ctxSc || opts.ctxTc; return opts.ctxTc || opts.ctxSc; }
  function num(v, def) { v = Math.floor(Number(v)); return isFinite(v) ? v : def; }
  function fr(n, d) { return n + '/' + d; }
  function sym() { return op === '-' ? '−' : '+'; }
  var aN = Math.max(0, num(opts.aNum, 1)), aD = Math.max(1, num(opts.aDen, 2));
  var bN = Math.max(0, num(opts.bNum, 2)), bD = Math.max(1, num(opts.bDen, 5));
  var op = opts.op === '-' ? '-' : '+';
  var base = C.compute(aN, aD, bN, bD, op);
  if (!base) return null;
  var eventKey = opts.eventKey || 'common-denom-builder';
  var ctx = curCtx() || (fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD));
  var choices = C.suggestChoices(aD, bD);
  var phase = 'pick', chosen = null, calc = null, addA = 0, addB = 0, bowl = 0, removed = 0;
  var showHint = false, clashHit = false, done = false, streak = 0, bonusIdx = 0, usingBonus = false;
  var msgState = { kind: '', den: 0 };
  root.classList.add('cdb-mount'); root.setAttribute('data-ad-interactive', 'common-denom-builder'); root.setAttribute('data-cpa-skill', '5N2');
  root.innerHTML = '<div class="cdb-head"><div class="cdb-title">' + t('通分互動圖解：化為同分母', null, 'Common denominator: equal parts') + '</div><span class="bk-streak" data-cdb="streak" hidden></span><div class="cdb-ctx">' + esc(ctx) + '</div></div>' +
  '<div class="cdb-steps" data-cdb="steps"></div><div class="cdb-clash" data-cdb="clash" data-testid="cdb-clash-stage" hidden></div><div class="cdb-bars" data-cdb="bars"></div>' +
  '<div class="cdb-phase" data-cdb="phase"></div><div class="cdb-picks" data-cdb="picks" role="group"></div><div class="cdb-msg" data-cdb="msg"></div>' +
  '<div class="cdb-hint-row" data-cdb="hintRow"><button type="button" class="cdb-hint-btn" data-cdb="hintBtn"></button><div class="cdb-hint-box" data-cdb="hintBox"></div></div>' +
  '<div class="cdb-bowl" data-cdb="bowl"></div><div class="cdb-done" data-cdb="done"></div>' +
  '<div class="cdb-actions"><button type="button" class="btn-secondary" data-cdb="reset">' + t('重新開始', null, 'Start again') + '</button><button type="button" class="cdb-btn ok" data-cdb="next" hidden>' + t('再挑戰一組 →', null, 'Try another →') + '</button></div>';
  var q = function (k) { return root.querySelector('[data-cdb="' + k + '"]'); };
  var stepsEl = q('steps'), clashEl = q('clash'), barsEl = q('bars'), phaseEl = q('phase'), picksEl = q('picks');
  var hintRowEl = q('hintRow'), hintBtnEl = q('hintBtn'), hintBoxEl = q('hintBox'), bowlEl = q('bowl'), doneEl = q('done');
  var msgEl = q('msg'), resetBtn = q('reset'), nextBtn = q('next'), streakEl = q('streak');
  function syncStreak() { if (!streakEl) return; streakEl.hidden = streak <= 0; if (streak > 0) streakEl.textContent = t('連勝 ×' + streak, null, 'Streak ×' + streak); }
  function setMsg(tx, cl) { msgEl.className = 'cdb-msg' + (cl ? ' ' + cl : ''); msgEl.textContent = tx || ''; }
  function paintMsg() {
   var k = msgState.kind, den = msgState.den;
   if (!k) { setMsg(''); return; }
   if (k === 'done') setMsg(t('看懂了嗎？先把格切一樣大，再只把分子相加減！', null, 'Equal pieces first, then add or subtract numerators only!'), 'ok');
   else if (k === 'simplify' && calc) setMsg(t(fr(calc.resultN, calc.resultD) + ' 還可以約分！選出最簡分數。', null, fr(calc.resultN, calc.resultD) + ' can be simplified — pick simplest form.'));
   else if (k === 'simp_bad') setMsg(t('還不是最簡分數，再看看分子分母能否同除。', null, 'Not simplest form yet — check common factors.'), 'bad');
   else if (k === 'den_ok') setMsg(den === base.common ? t('切齊了！' + den + ' 是最小公倍數，深色原切線沒變位！', null, 'Aligned! ' + den + ' is the L.C.M. — dark original cuts stayed in place!') : t('切齊了！' + den + ' 也是公倍數，一樣可以算！', null, 'Aligned! ' + den + ' is also a valid common multiple!'), 'ok');
   else if (k === 'den_wrong') {
    var okA = den % aD === 0, okB = den % bD === 0;
    setMsg((den === aD + bD && !okA && !okB) ? t(den + ' 格不行：通分不是把分母相加，要找公倍數！', null, den + ' fails: find a common multiple, not ' + aD + '+' + bD + '!')
     : (okA && !okB ? t(den + ' 格切不齊：B（' + bD + ' 格）切不出 ' + den + ' 格 ✗。', null, den + ' fails on B (' + bD + ') ✗.')
     : (!okA && okB ? t(den + ' 格切不齊：A（' + aD + ' 格）切不出 ' + den + ' 格 ✗。', null, den + ' fails on A (' + aD + ') ✗.')
     : t(den + ' 格切不齊：A、B 都除不盡 ✗。試看倍數提示！', null, den + ' does not divide ' + aD + ' or ' + bD + ' ✗. Try the hint!'))), 'bad');
   }
  }
  function makeCalc(com) {
   var aEq = C.toEquiv(aN, aD, com), bEq = C.toEquiv(bN, bD, com);
   if (!aEq || !bEq) return null;
   var rN = op === '+' ? aEq.n + bEq.n : aEq.n - bEq.n;
   if (op === '-' && rN < 0) return null;
   return { common: com, aEq: aEq, bEq: bEq, resultN: rN, resultD: com, simplified: C.simplify(rN, com) };
  }
  function needsSimp() { return !!(calc && (calc.simplified.n !== calc.resultN || calc.simplified.d !== calc.resultD)); }
  function renderSteps() {
   var s1 = phase === 'pick' ? 'now' : 'past', s2 = phase === 'pieces' ? 'now' : (phase === 'simplify' || phase === 'done' ? 'past' : ''), s3 = phase === 'simplify' ? 'now' : (phase === 'done' ? 'past' : '');
   stepsEl.innerHTML = '<span class="cdb-step ' + s1 + '">' + t('① 切出同分母（通分）', null, '1. Common denominator') + '</span><span class="cdb-step ' + s2 + '">' + (op === '+' ? t('② 分子相加', null, '2. Add numerators') : t('② 分子相減', null, '2. Subtract numerators')) + '</span>' + (needsSimp() || phase === 'simplify' ? ('<span class="cdb-step ' + s3 + '">' + t('③ 約至最簡', null, '3. Simplify') + '</span>') : '');
  }
  function cTrack(n, d, cl) { var s = '', i, m = Math.min(n, d); for (i = 0; i < d; i++) s += '<div class="cdb-cc' + (i < m ? (' ' + cl) : '') + '"></div>'; return '<div class="cdb-ctrk">' + s + '</div>'; }
  function renderClash() {
   if (!clashEl) return;
   if (phase !== 'pick' || aD === bD) { clashEl.hidden = true; clashEl.innerHTML = ''; return; }
   clashEl.hidden = false; clashEl.className = 'cdb-clash' + (clashHit ? ' hit' : '');
   clashEl.innerHTML = '<button type="button" class="cdb-btn' + (clashHit ? ' bad' : '') + '" data-cdb="clashBtn" data-testid="cdb-clash-btn" style="min-height:44px;font-size:.82rem">' +
    (clashHit ? t('尺規碰撞：1/' + aD + ' 與 1/' + bD + ' 切線對不上！', null, 'Ruler clash: 1/' + aD + ' & 1/' + bD + ' cuts do NOT align!') : t('試直接加減：看 ' + fr(aN, aD) + ' vs ' + fr(bN, bD) + ' 尺規碰撞', null, 'Test clash: ' + fr(aN, aD) + ' vs ' + fr(bN, bD) + ' ruler')) + '</button>' +
    (clashHit ? ('<div class="cdb-cbars">' + cTrack(aN, aD, 'fa') + cTrack(bN, bD, 'fb') + '</div><div class="cdb-ct">' + t('格寬不同（1/' + aD + ' ≠ 1/' + bD + '），紅切線錯開，必須先切齊同分母！', null, 'Unequal slice widths (1/' + aD + ' ≠ 1/' + bD + ') clash — slice to a common denominator first!') + '</div>') : '');
  }
  function barCard(name, ck, n, d, eq) {
   var den = eq ? eq.d : d, fill = Math.max(0, Math.min(eq ? eq.n : n, den)), fac = eq ? Math.round(eq.d / d) : 1, segs = '', i;
   for (i = 0; i < den; i++) segs += '<div class="cdb-seg' + (i < fill ? (' fill-' + ck) : '') + (eq && fac > 1 && i > 0 && i % fac === 0 ? ' orig-cut' : '') + '"></div>';
   var eqS = isEN() ? ' = ' : ' ＝ ';
   var eqT = eq ? (fr(n, d) + eqS + fr(eq.n, eq.d) + (fac > 1 ? t('（每格切 ' + fac + ' 份）', null, ' (×' + fac + ')') : t('（不用重切）', null, ' (aligned)'))) : t('共 ' + d + ' 格 · 塗 ' + n + ' 格', null, d + ' parts · ' + n + ' shaded');
   return '<div class="cdb-card"><div class="cdb-label"><span><span class="cdb-dot ' + ck + '"></span>' + name + ' ' + fr(n, d) + '</span>' + (chosen === base.common && eq ? '<span class="cdb-bonus">' + t('最少刀數', null, 'Fewest cuts') + '</span>' : '') + '</div><div class="cdb-bar" style="--den:' + den + '">' + segs + '</div><div class="cdb-eq">' + eqT + '</div></div>';
  }
  function renderBars() { barsEl.innerHTML = barCard('A', 'a', aN, aD, calc && calc.aEq) + barCard('B', 'b', bN, bD, calc && calc.bEq); }
  function renderPicks() {
   var h = '', i;
   for (i = 0; i < choices.length; i++) h += '<button type="button" class="cdb-btn' + (chosen === choices[i] ? ' sel' : '') + '" data-cdb-den="' + choices[i] + '"' + (phase !== 'pick' ? ' disabled' : '') + '>' + choices[i] + t(' 格', null, ' parts') + '</button>';
   picksEl.innerHTML = h;
   if (hintRowEl) {
    hintRowEl.style.display = phase === 'pick' ? 'block' : 'none';
    if (hintBtnEl) hintBtnEl.textContent = showHint ? t('▲ 收起倍數提示', null, '▲ Hide multiples') : t('看倍數提示', null, 'See multiples hint');
    if (hintBoxEl) {
     hintBoxEl.className = 'cdb-hint-box' + (showHint ? ' show' : '');
     if (showHint) {
      var lim = Math.max(base.common * 2, 12), sep = isEN() ? ', ' : '、';
      hintBoxEl.innerHTML = '<div><span class="cdb-dot a"></span>A (' + aD + '): ' + C.multiplesUpTo(aD, lim).slice(0, 6).join(sep) + '</div><div><span class="cdb-dot b"></span>B (' + bD + '): ' + C.multiplesUpTo(bD, lim).slice(0, 6).join(sep) + '</div>';
     }
    }
   }
  }
  function packChoices() {
   var s = calc.simplified, out = [];
   function add(n, d) { if (n < 0 || d < 1) return; var k = n + '/' + d; for (var i = 0; i < out.length; i++) if (out[i].key === k) return; out.push({ n: n, d: d, key: k }); }
   add(s.n, s.d); add(calc.resultN, calc.resultD);
   if (C.gcd(calc.resultN, calc.resultD) > 2 && calc.resultN % 2 === 0 && calc.resultD % 2 === 0) add(calc.resultN / 2, calc.resultD / 2);
   add(s.n, calc.resultD); return out.slice(0, 3);
  }
  function mergeVis(aC, bC, tk) {
   var tot = Math.max(chosen, op === '+' ? (aC + bC) : calc.aEq.n), rows = Math.max(1, Math.ceil(tot / chosen)), h = '<div class="cdb-merge-wrap">', idx = 0, r, c;
   for (r = 0; r < rows; r++) {
    h += '<div class="cdb-bar cdb-merge-bar" style="--den:' + chosen + '">';
    for (c = 0; c < chosen; c++) {
     var cl = 'cdb-seg';
     if (op === '+') { if (idx < aC) cl += ' fill-a'; else if (idx < aC + bC) cl += ' fill-b'; }
     else { if (idx < calc.aEq.n - tk) cl += ' fill-a'; else if (idx < calc.aEq.n) cl += ' taken'; }
     h += '<div class="' + cl + '"></div>'; idx++;
    }
    h += '</div>';
   }
   return h + '</div>';
  }
  function notifyDone(p) { if (typeof opts.onDone === 'function') { try { opts.onDone(p); } catch (eCb) {} } }
  function finishDone() {
   phase = 'done'; done = true; streak++; syncStreak(); sfx('correct', 'light');
   if (nextBtn) nextBtn.hidden = false;
   var eqS = isEN() ? ' = ' : ' ＝ ', ch = fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD) + eqS + fr(calc.aEq.n, calc.aEq.d) + ' ' + sym() + ' ' + fr(calc.bEq.n, calc.bEq.d) + eqS + fr(calc.resultN, calc.resultD);
   if (needsSimp()) ch += eqS + fr(calc.simplified.n, calc.simplified.d);
   doneEl.innerHTML = '<div>' + t('完成了！答案是 ', null, 'Done! Answer: ') + fr(calc.simplified.n, calc.simplified.d) + '</div><div style="font-size:1.02rem;margin-top:4px;color:#123b38">' + esc(ch) + '</div>';
   doneEl.classList.add('show'); msgState = { kind: 'done', den: chosen }; paintMsg();
   var det = { denominator: chosen, result: { n: calc.resultN, d: calc.resultD }, simplified: calc.simplified };
   fire(root, eventKey, 'done', det); notifyDone(det); render();
  }
  function renderBowl() {
   if (!calc || phase === 'pick') { bowlEl.className = 'cdb-bowl'; bowlEl.innerHTML = ''; return; }
   bowlEl.className = 'cdb-bowl show'; var h = '';
   if (phase === 'pieces') {
    if (op === '+') {
     bowl = addA + addB; var rA = addA >= calc.aEq.n && addB >= calc.bEq.n;
     h += '<div class="cdb-mini">' + t('每格都是 1/' + chosen + '！把 A 和 B 拼進同一條長條：', null, 'Every piece is 1/' + chosen + '! Combine A and B:') + '</div>' + mergeVis(addA, addB, 0);
     h += rA ? ('<div class="cdb-live-eq"><span class="ca">' + fr(addA, chosen) + '</span> + <span class="cb">' + fr(addB, chosen) + '</span>' + (isEN() ? ' = ' : ' ＝ ') + '<span class="cr">' + fr(bowl, chosen) + '</span></div>')
      : (bowl > 0 ? ('<div class="cdb-live-eq">' + t('已放入：', null, 'Placed: ') + '<span class="cr">' + fr(bowl, chosen) + '</span></div>') : '');
     h += '<div class="cdb-controls"><button type="button" class="cdb-btn btn-a" data-cdb-piece="A"' + (addA >= calc.aEq.n ? ' disabled' : '') + '>' + (addA >= calc.aEq.n ? t('✓ 已放 A', null, '✓ A') : t('放入 A（' + calc.aEq.n + ' 格）', null, 'Add A (' + calc.aEq.n + ')')) + '</button>' +
      '<button type="button" class="cdb-btn btn-b" data-cdb-piece="B"' + (addB >= calc.bEq.n ? ' disabled' : '') + '>' + (addB >= calc.bEq.n ? t('✓ 已放 B', null, '✓ B') : t('放入 B（' + calc.bEq.n + ' 格）', null, 'Add B (' + calc.bEq.n + ')')) + '</button>' +
      '<button type="button" class="cdb-btn ok" data-cdb-confirm' + (rA ? '' : ' disabled') + '>' + t('確認答案', null, 'Confirm') + '</button></div>';
    } else {
     bowl = calc.aEq.n - removed; var rS = removed >= calc.bEq.n;
     h += '<div class="cdb-mini">' + t('先放好 A（' + calc.aEq.n + ' 格），再拿走 B（' + calc.bEq.n + ' 格）：', null, 'Start with A (' + calc.aEq.n + '), take away B (' + calc.bEq.n + '):') + '</div>' + mergeVis(calc.aEq.n, 0, removed);
     h += '<div class="cdb-live-eq"><span class="ca">' + fr(calc.aEq.n, chosen) + '</span>' + (rS ? (' − <span class="cb">' + fr(calc.bEq.n, chosen) + '</span>' + (isEN() ? ' = ' : ' ＝ ') + '<span class="cr">' + fr(bowl, chosen) + '</span>') : '') + '</div>';
     h += '<div class="cdb-controls"><button type="button" class="cdb-btn btn-b" data-cdb-piece="take"' + (rS ? ' disabled' : '') + '>' + (rS ? t('✓ 已拿走 B', null, '✓ Took B') : t('拿走 B（' + calc.bEq.n + ' 格）', null, 'Take B (' + calc.bEq.n + ')')) + '</button><button type="button" class="cdb-btn ok" data-cdb-confirm' + (rS ? '' : ' disabled') + '>' + t('確認答案', null, 'Confirm') + '</button></div>';
    }
   } else if (phase === 'simplify') {
    var ps = packChoices(), g = C.gcd(calc.resultN, calc.resultD);
    h += '<div class="cdb-mini">' + t('約到最簡：' + fr(calc.resultN, calc.resultD) + ' 上下同 ÷ ' + g + '：', null, 'Simplify ' + fr(calc.resultN, calc.resultD) + ' ÷ ' + g + ':') + '</div>' + mergeVis(calc.aEq.n, op === '+' ? calc.bEq.n : 0, op === '-' ? calc.bEq.n : 0) + '<div class="cdb-packs">';
    for (var i = 0; i < ps.length; i++) h += '<button type="button" class="cdb-btn" data-cdb-pack="' + ps[i].key + '">' + ps[i].key + '</button>';
    h += '</div>';
   } else h += mergeVis(calc.aEq.n, op === '+' ? calc.bEq.n : 0, op === '-' ? calc.bEq.n : 0);
   bowlEl.innerHTML = h;
  }
  function render() {
   renderSteps(); renderClash(); renderBars(); renderPicks(); renderBowl();
   phaseEl.textContent = phase === 'pick' ? (aD === bD ? t('兩條格數已相同，選 ' + aD + ' 格開始！', null, 'Pick ' + aD + ' parts!') : t('格寬不同不能直接算！選一個兩條都能平分的新格數：', null, 'Pick a common denominator that divides BOTH bars evenly:'))
    : (phase === 'pieces' ? (op === '+' ? t('每格一樣大，點下方按鈕合併兩條：', null, 'All parts match — combine both bars:') : t('每格一樣大，點下方按鈕從 A 拿走 B：', null, 'All parts match — take B from A:'))
    : (phase === 'simplify' ? t('最後一步：約到最簡分數！', null, 'Last step: simplify!') : t('全部完成！', null, 'All done!')));
  }
  function pickDen(btn, den) {
   if (phase !== 'pick') return;
   fire(root, eventKey, 'pick-den', { denominator: den });
   if (!C.isCommonMultiple(aD, bD, den)) {
    sfx('wrong', 'error'); btn.classList.remove('bad'); void btn.offsetWidth; btn.classList.add('bad');
    msgState = { kind: 'den_wrong', den: den }; paintMsg(); fire(root, eventKey, 'den-wrong', { denominator: den }); return;
   }
   sfx('tick', 'light'); chosen = den; calc = makeCalc(den); phase = 'pieces'; addA = 0; addB = 0; removed = 0; bowl = op === '+' ? 0 : calc.aEq.n;
   msgState = { kind: 'den_ok', den: den }; paintMsg();
   fire(root, eventKey, 'den-ok', { denominator: den, lcm: base.common, aEq: calc.aEq, bEq: calc.bEq });
   if (opts.doneOnAlign) notifyDone({ denominator: den, aEq: calc.aEq, bEq: calc.bEq, aligned: true });
   render();
  }
  if (clashEl) clashEl.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('[data-cdb="clashBtn"]')) { clashHit = true; sfx('wrong', 'light'); fire(root, eventKey, 'ruler-clash', { aD: aD, bD: bD }); renderClash(); } });
  picksEl.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-cdb-den]') : null; if (b) pickDen(b, Number(b.getAttribute('data-cdb-den'))); });
  if (hintBtnEl) hintBtnEl.addEventListener('click', function () { showHint = !showHint; renderPicks(); });
  bowlEl.addEventListener('click', function (ev) {
   var pc = ev.target.closest ? ev.target.closest('[data-cdb-piece]') : null;
   if (pc && phase === 'pieces') {
    var src = pc.getAttribute('data-cdb-piece'); sfx('tick');
    if (src === 'A' && addA < calc.aEq.n) addA = calc.aEq.n;
    if (src === 'B' && addB < calc.bEq.n) addB = calc.bEq.n;
    if (src === 'take' && removed < calc.bEq.n) removed = calc.bEq.n;
    bowl = op === '+' ? addA + addB : calc.aEq.n - removed;
    fire(root, eventKey, 'piece', { source: src, bowl: bowl, denominator: chosen }); render(); return;
   }
   if (ev.target.closest && ev.target.closest('[data-cdb-confirm]') && phase === 'pieces') {
    if (bowl === calc.resultN) { if (!needsSimp()) finishDone(); else { phase = 'simplify'; msgState = { kind: 'simplify', den: chosen }; paintMsg(); render(); } }
    return;
   }
   var pk = ev.target.closest ? ev.target.closest('[data-cdb-pack]') : null;
   if (pk && phase === 'simplify') {
    if (pk.getAttribute('data-cdb-pack') === fr(calc.simplified.n, calc.simplified.d)) finishDone();
    else { sfx('wrong', 'error'); pk.classList.remove('bad'); void pk.offsetWidth; pk.classList.add('bad'); msgState = { kind: 'simp_bad', den: chosen }; paintMsg(); }
   }
  });
  function reset(silent) {
   phase = 'pick'; chosen = null; calc = null; addA = 0; addB = 0; bowl = 0; removed = 0; showHint = false; clashHit = false; done = false;
   doneEl.classList.remove('show'); doneEl.textContent = ''; if (nextBtn) nextBtn.hidden = true; msgState = { kind: '', den: 0 }; setMsg(''); render();
   if (!silent) fire(root, eventKey, 'reset', {});
  }
  resetBtn.addEventListener('click', function () { sfx('tick'); reset(false); });
  if (nextBtn) nextBtn.addEventListener('click', function () {
   sfx('tick'); var pair = (op === '-' ? BONUS_SUB : BONUS_ADD)[bonusIdx++ % 5];
   aN = pair[0]; aD = pair[1]; bN = pair[2]; bD = pair[3]; usingBonus = true;
   base = C.compute(aN, aD, bN, bD, op); choices = C.suggestChoices(aD, bD); ctx = fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD);
   var ce = root.querySelector('.cdb-ctx'); if (ce) ce.textContent = ctx; reset(true);
  });
  function relocalizeChrome() {
   ctx = usingBonus ? (fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD)) : (curCtx() || (fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD)));
   var ti = root.querySelector('.cdb-title'); if (ti) ti.textContent = t('通分互動圖解：化為同分母', null, 'Common denominator: equal parts');
   var ce = root.querySelector('.cdb-ctx'); if (ce) ce.textContent = ctx;
   if (resetBtn) resetBtn.textContent = t('重新開始', null, 'Start again');
   if (nextBtn) nextBtn.textContent = t('再挑戰一組 →', null, 'Try another →');
   syncStreak();
   if (done && calc) {
    var eqS2 = isEN() ? ' = ' : ' ＝ ', ch = fr(aN, aD) + ' ' + sym() + ' ' + fr(bN, bD) + eqS2 + fr(calc.aEq.n, calc.aEq.d) + ' ' + sym() + ' ' + fr(calc.bEq.n, calc.bEq.d) + eqS2 + fr(calc.resultN, calc.resultD);
    if (needsSimp()) ch += eqS2 + fr(calc.simplified.n, calc.simplified.d);
    doneEl.innerHTML = '<div>' + t('完成了！答案是 ', null, 'Done! Answer: ') + fr(calc.simplified.n, calc.simplified.d) + '</div><div style="font-size:1.02rem;margin-top:4px;color:#143a57">' + esc(ch) + '</div>';
   }
   paintMsg(); render();
  }
  reset(true); fire(root, eventKey, 'mount', { a: { n: aN, d: aD }, b: { n: bN, d: bD }, op: op, lcm: base.common }); C.bindLang(root, relocalizeChrome);
  return { reset: reset, el: root, relocalize: relocalizeChrome, getState: function () { return { phase: phase, denominator: chosen, done: done, result: calc ? calc.simplified : null }; } };
 }
 return { mount: mount, injectCSS: injectCSS };
})();
