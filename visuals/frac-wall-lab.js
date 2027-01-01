/**
 * frac-wall-lab.js — 分數燈籠坊：等值分數牆＋[0,3] 假分數↔帶分數數線（4N6）.
 *
 * MathFracWallLab.mount({ root, eventKey, maxWholes?, initN?, initD?, onDone? })
 *
 * Polypad / PhET Equality Lab verbs on a FIXED whole:
 * shade → rename (×2 / ×3) → previous layer stays aligned → live equivalence ribbon
 * + [0,1] or [0,3] number-line bead + improper <-> mixed dual readout (5/4 = 1 1/4).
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
 '.mfw-mount{display:block;width:100%;box-sizing:border-box;--brand:#e65100;--ok:#2e7d32;--wait:#ef6c00;--ink:#4a2800;--whole:' + WHOLE_PX + 'px;margin:12px 0;padding:13px;border-radius:16px;background:linear-gradient(160deg,rgba(255,179,0,.12),rgba(230,81,0,.07));border:1.5px solid rgba(230,81,0,.28)}' +
 '.mfw-mount.compact{padding:8px;margin:8px 0}' +
 '.mfw-title{font-weight:900;color:var(--ink);margin-bottom:5px;font-size:.96rem}' +
 '.mfw-mount.compact .mfw-title{font-size:.88rem;margin-bottom:4px}' +
 '.mfw-hint{font-size:.86rem;font-weight:800;color:#6b4423;line-height:1.45;margin-bottom:8px}' +
 '.mfw-mount.compact .mfw-hint{font-size:.8rem;margin-bottom:4px;line-height:1.35}' +
 '.mfw-modes,.mfw-dens{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:6px 0}' +
 '.mfw-pill{min-height:38px;padding:6px 11px;border-radius:999px;border:1.5px solid #ffcc80;background:#fff;font-weight:900;font-size:.78rem;color:var(--ink);cursor:pointer;font-family:inherit}' +
 '.mfw-pill.on{background:#e65100;color:#fff;border-color:#bf360c}' +
 '.mfw-dual{margin:8px auto 4px;max-width:380px;padding:7px 12px;border-radius:12px;background:#fff8e1;border:1.5px solid #ffb74d;text-align:center;font-weight:900;color:#bf360c;font-size:.96rem;font-variant-numeric:tabular-nums}' +
 '.mfw-dual-sub{font-size:.76rem;font-weight:800;color:#6b4423;margin-top:2px}' +
 '.mfw-stack{width:var(--whole);max-width:88vw;margin:10px auto 0;position:relative}' +
 '.mfw-half-mark{position:absolute;left:50%;top:0;bottom:0;width:0;border-left:2px dashed #bf360c;opacity:.72;z-index:2;pointer-events:none;transform:translateX(-1px)}' +
 '.mfw-whole-mark{position:absolute;top:0;bottom:0;width:0;border-left:2px dashed rgba(107,68,35,.5);z-index:2;pointer-events:none;transform:translateX(-1px)}' +
 '.mfw-row-wrap{margin:0 0 8px}' +
 '.mfw-row-cap{display:flex;justify-content:space-between;align-items:center;font-size:.76rem;font-weight:800;color:#6b4423;margin:0 0 3px}' +
 '.mfw-frac-tag{display:inline-block;padding:1px 8px;border-radius:999px;background:#fff;border:1.5px solid #ffb74d;color:#bf360c;font-weight:900;font-size:.8rem;font-variant-numeric:tabular-nums}' +
 '.mfw-wall{display:flex;height:38px;border:2.5px solid #ffcc80;border-radius:10px;overflow:hidden;background:#fff8e1;box-sizing:border-box}' +
 '.mfw-wall.live{height:46px;border-color:#e65100}' +
 '.mfw-cell{flex:1 1 0;min-width:6px;min-height:36px;border-right:1.5px solid #e65100;background:#fff3e0;touch-action:manipulation;padding:0}' +
 '.mfw-cell.wsep{border-right:3px solid #4a2800}' +
 '.mfw-wall.live .mfw-cell{min-height:44px;cursor:pointer}' +
 '.mfw-wall.frozen .mfw-cell{cursor:default}' +
 '.mfw-cell:last-child{border-right:none}' +
 '.mfw-cell.on{background:linear-gradient(180deg,#ffb300,#ef6c00)}' +
 '.mfw-cell:focus{outline:2px solid #bf360c;outline-offset:-2px}' +
 '.mfw-eq-ribbon{margin:10px auto 6px;max-width:380px;padding:8px 12px;border-radius:12px;background:#fff;border:1.5px solid #ffd599;color:var(--ink);text-align:center;font-size:.88rem;font-weight:900;line-height:1.45}' +
 '.mfw-eq-ribbon.ok{background:#e8f5e9;border-color:#66bb6a;color:#1b5e20}' +
 '.mfw-eq-chain{font-size:1.06rem;color:#bf360c;letter-spacing:.02em;margin-bottom:2px;font-variant-numeric:tabular-nums}' +
 '.mfw-eq-ribbon.ok .mfw-eq-chain{color:#1b5e20}' +
 '.mfw-ctrls{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0 6px}' +
 '.mfw-btn{min-width:5.2em;min-height:44px;padding:10px 12px;border-radius:12px;border:2px solid #ffcc80;background:#fff;font-weight:900;color:var(--ink);cursor:pointer;touch-action:manipulation;font-family:inherit}' +
 '.mfw-btn:hover:not(:disabled){border-color:var(--brand);background:#fff8e1}' +
 '.mfw-btn.pulse{border-color:#e65100;background:#fff3e0;box-shadow:0 0 0 3px rgba(230,81,0,.16)}' +
 '.mfw-btn:disabled{opacity:.46;cursor:default}' +
 '.mfw-line-wrap{width:var(--whole);max-width:88vw;margin:14px auto 10px;position:relative;padding:18px 0 24px}' +
 '.mfw-line{height:4px;background:#bf360c;border-radius:2px;position:relative}' +
 '.mfw-tick{position:absolute;top:-6px;width:2px;height:14px;background:#bf360c;transform:translateX(-1px)}' +
 '.mfw-tick.whole{top:-9px;width:3px;height:20px;background:#4a2800}' +
 '.mfw-ends{position:relative;height:18px;margin-top:8px}' +
 '.mfw-end{position:absolute;top:0;font-size:.74rem;font-weight:900;color:#6b4423;transform:translateX(-50%)}' +
 '.mfw-end.zero{left:0;transform:none}' +
 '.mfw-end.half{left:50%;color:#bf360c}' +
 '.mfw-end.one{right:0;transform:none}' +
 '.mfw-bead{position:absolute;top:-21px;width:42px;height:42px;margin-left:-21px;border-radius:50%;background:radial-gradient(circle at center,#ffb300 0 11px,#e65100 11px 14px,transparent 14px);border:none;cursor:ew-resize;touch-action:none}' +
 '.mfw-clues{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px auto 0}' +
 '.mfw-clue{padding:4px 10px;border-radius:999px;border:1.5px solid #ffd599;background:#fffdf7;font-weight:800;font-size:.76rem;color:#7a4f1b;text-align:center}' +
 '.mfw-mount.compact .mfw-clues{display:none}' +
 '.mfw-mount.compact .mfw-msg{min-height:0;margin-top:4px}' +
 '.mfw-clue.ok{background:#e8f5e9;border-color:#66bb6a;color:var(--ok)}' +
 '.mfw-clue.wait{background:#fff8e1;border-color:#ffd599;color:var(--wait)}' +
 '.mfw-msg{text-align:center;font-weight:800;color:var(--ink);font-size:.84rem;line-height:1.45;min-height:1.3em;margin-top:6px}' +
 '.mfw-msg.ok{color:var(--ok)}' +
 '.mfw-actions{display:flex;justify-content:center;margin-top:8px}' +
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
 try {
 if (window.MathLanternPaneCore && MathLanternPaneCore.notifyToy) MathLanternPaneCore.notifyToy(root, eventKey, detail || {});
 } catch (e2) {}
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
 var maxWholes = opts.maxWholes === 3 ? 3 : 1;
 var showRange = !opts.compact || opts.showRangeToggle || maxWholes > 1;
 var initD = opts.initD ? Math.max(2, Math.min(MAX_DEN, Math.floor(Number(opts.initD)))) : (maxWholes > 1 ? 4 : 2);
 var initN = opts.initN != null ? Math.max(0, Math.min(initD * maxWholes, Math.floor(Number(opts.initN)))) : (maxWholes > 1 ? 5 : 0);
 var n = initN;
 var d = initD;
 var expanded = false;
 var completed = false;
 var dragging = false;
 var layers = [];
 root.classList.add('mfw-mount');
 if (opts.compact) root.classList.add('compact');
 root.setAttribute('data-ad-interactive', 'frac-wall-lab');
 root.setAttribute('data-cpa-skill', '4N6');
 root.setAttribute('data-construct', '1');
 root.setAttribute('data-testid', opts.testId || 'frac-wall-lab');
 var HINT1_ZH = '① 點「塗一格」塗出左邊一半 → ② 按「×2」或「×3」，看格子變密後長度有沒有變！';
 var HINT1_SC = '① 点“涂一格”涂出左边一半 → ② 按“×2”或“×3”，看格子变密后长度有没有变！';
 var HINT1_EN = '1. Tap "Shade one" to fill half → 2. Tap "×2" or "×3" and watch the length stay identical!';
 var HINT3_ZH = '在 [0, 3] 數線與分數條上自由塗色（如 5/4 = 1 又 1/4），再按「×2」看切細後位置不變！';
 var HINT3_SC = '在 [0, 3] 数线与分数条上自由涂色（如 5/4 = 1 又 1/4），再按“×2”看切细后位置不变！';
 var HINT3_EN = 'Shade across [0, 3] (e.g. 5/4 = 1 1/4), then tap "×2" to see finer cuts stay at the exact same point!';
 function fmtMixed(nn, dd) {
 var w = Math.floor(nn / dd), r = nn % dd;
 if (nn === 0) return '0';
 if (w === 0) return nn + '/' + dd;
 if (r === 0) return String(w);
 return w + t(' 又 ', ' 又 ', ' ') + r + '/' + dd;
 }
 function fmtDual(nn, dd) {
 if (nn < dd) return nn + '/' + dd;
 return nn + '/' + dd + t(' ＝ ', ' ＝ ', ' = ') + fmtMixed(nn, dd);
 }
 root.innerHTML =
 '<div class="mfw-title" data-mfw="title"></div>' +
 '<div class="mfw-hint" data-mfw="hint"></div>' +
 (showRange
 ? '<div class="mfw-modes" data-mfw="modes">' +
 '<button type="button" class="mfw-pill" data-mfw-range="1"></button>' +
 '<button type="button" class="mfw-pill" data-mfw-range="3" data-testid="mfw-range-3"></button>' +
 '</div>' +
 '<div class="mfw-dens" data-mfw="dens">' +
 '<button type="button" class="mfw-pill" data-mfw-den="2">1/2</button>' +
 '<button type="button" class="mfw-pill" data-mfw-den="3">1/3</button>' +
 '<button type="button" class="mfw-pill" data-mfw-den="4">1/4</button>' +
 '<button type="button" class="mfw-pill" data-mfw-den="6">1/6</button>' +
 '</div>' : '') +
 '<div class="mfw-dual" data-mfw="dual" data-testid="mfw-dual-readout" hidden></div>' +
 '<div class="mfw-stack" data-mfw="stack">' +
 '<div class="mfw-half-mark" data-mfw="halfmark" aria-hidden="true"></div>' +
 '<div data-mfw="wholemarks" aria-hidden="true"></div>' +
 '<div data-mfw="layers"></div>' +
 '</div>' +
 '<div class="mfw-eq-ribbon" data-mfw="ribbon"></div>' +
 '<div class="mfw-ctrls">' +
 '<button type="button" class="mfw-btn" data-mfw="plus">' + t('塗一格', '涂一格', 'Shade one') + '</button>' +
 '<button type="button" class="mfw-btn" data-mfw="minus">' + t('清一格', '清一格', 'Clear one') + '</button>' +
 '<button type="button" class="mfw-btn" data-mfw="x2">' + t('×2 切細', '×2 切细', '×2 cuts') + '</button>' +
 '<button type="button" class="mfw-btn" data-mfw="x3">' + t('×3 切細', '×3 切细', '×3 cuts') + '</button>' +
 '</div>' +
 '<div class="mfw-line-wrap" data-mfw="linewrap">' +
 '<div class="mfw-line" data-mfw="line"></div>' +
 '<button type="button" class="mfw-bead" data-mfw="bead" role="slider" aria-valuemin="0" aria-valuemax="2" aria-valuenow="0" aria-label="' + t('拖珠子對齊格子', '拖珠子对齐格子', 'Drag the bead to snap to a tick') + '"></button>' +
 '<div class="mfw-ends" data-mfw="ends"></div>' +
 '</div>' +
 '<div class="mfw-clues">' +
 '<div class="mfw-clue wait" data-clue="half"></div>' +
 '<div class="mfw-clue wait" data-clue="rename"></div>' +
 '<div class="mfw-clue wait" data-clue="line"></div>' +
 '</div>' +
 '<div class="mfw-msg" data-mfw="msg"></div>' +
 '<div class="mfw-actions"><button type="button" class="btn-secondary" data-mfw="reset">' + t('重新開始', '重新开始', 'Start again') + '</button></div>';
 var titleEl = root.querySelector('[data-mfw="title"]');
 var hintEl = root.querySelector('[data-mfw="hint"]');
 var dualEl = root.querySelector('[data-mfw="dual"]');
 var halfMarkEl = root.querySelector('[data-mfw="halfmark"]');
 var wholeMarksEl = root.querySelector('[data-mfw="wholemarks"]');
 var layersEl = root.querySelector('[data-mfw="layers"]');
 var ribbonEl = root.querySelector('[data-mfw="ribbon"]');
 var lineEl = root.querySelector('[data-mfw="line"]');
 var endsEl = root.querySelector('[data-mfw="ends"]');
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
 function capN() { return d * maxWholes; }
 function pos() {
 if (C && C.linePos) return C.linePos(n, d, maxWholes);
 return d ? Math.min(1, n / (d * maxWholes)) : 0;
 }
 function isHalf() {
 if (C && C.equalValue) return C.equalValue(n, d, TARGET_N, TARGET_D);
 return n * TARGET_D === TARGET_N * d;
 }
 function clueState() {
 if (maxWholes > 1) {
 var overOne = n >= d && n > 0;
 var renameOk3 = expanded && layers.length > 0;
 var lineOk3 = n > 0;
 return { halfOk: overOne, renameOk: renameOk3, lineOk: lineOk3, all: overOne && renameOk3 && lineOk3 };
 }
 var halfOk = isHalf();
 var renameOk = expanded && d > 2;
 var lineOk = Math.abs(pos() - 0.5) < 0.001;
 return { halfOk: halfOk, renameOk: renameOk, lineOk: lineOk, all: halfOk && renameOk && lineOk };
 }
 function setClue(el, ok, okText, waitText) {
 if (!el) return;
 el.className = 'mfw-clue ' + (ok ? 'ok' : 'wait');
 el.textContent = ok ? okText : waitText;
 }
 function renderClues(st) {
 if (maxWholes > 1) {
 setClue(clueHalf, st.halfOk,
 t('✓ ① 塗過 1 整條（假／帶分數）', '✓ ① 涂过 1 整条（假／带分数）', '✓ 1. Past 1 whole'),
 t('① 塗出大於 1 的分數', '① 涂出大于 1 的分数', '1. Shade past 1'));
 setClue(clueRename, st.renameOk,
 t('✓ ② 格子變密、雙讀數同步', '✓ ② 格子变密、双读数同步', '✓ 2. Finer cuts synced'),
 t('② 按 ×2 / ×3 切細', '② 按 ×2 / ×3 切细', '2. Tap ×2 / ×3'));
 setClue(clueLine, st.lineOk,
 t('✓ ③ [0,3] 數線同步定位', '✓ ③ [0,3] 数线同步定位', '✓ 3. [0,3] line synced'),
 t('③ 拖動 [0,3] 數線珠子', '③ 拖动 [0,3] 数线珠子', '3. Drag bead on [0,3]'));
 return;
 }
 setClue(clueHalf, st.halfOk,
 t('✓ ① 已塗一半', '✓ ① 已涂一半', '✓ 1. Half shaded'),
 t('① 塗出一半', '① 涂出一半', '1. Shade half'));
 setClue(clueRename, st.renameOk,
 t('✓ ② 格子變密', '✓ ② 格子变密', '✓ 2. More cuts'),
 t('② 按 ×2 / ×3 切細', '② 按 ×2 / ×3 切细', '2. Tap ×2 / ×3'));
 setClue(clueLine, st.lineOk,
 t('✓ ③ 數線停在 1/2', '✓ ③ 数线停在 1/2', '✓ 3. Bead at 1/2'),
 t('③ 數線對齊 1/2', '③ 数线对齐 1/2', '3. Align at 1/2'));
 }
 function renderDual() {
 if (!dualEl) return;
 if (maxWholes <= 1 && n <= d) { dualEl.hidden = true; return; }
 dualEl.hidden = false;
 var w = Math.floor(n / d), r = n % d;
 var main = fmtDual(n, d);
 var sub = w > 0 && r > 0
 ? t('＝ ' + w + ' 個滿格（' + (w * d) + '/' + d + '）＋ 餘 ' + r + '/' + d, '＝ ' + w + ' 个满格（' + (w * d) + '/' + d + '）＋ 余 ' + r + '/' + d, '= ' + w + ' full whole(s) (' + (w * d) + '/' + d + ') + ' + r + '/' + d)
 : (w > 0 ? t('剛好湊滿 ' + w + ' 個完整整體！', '刚好凑满 ' + w + ' 个完整整体！', 'Exactly ' + w + ' full whole(s)!')
 : t('未滿 1 整條（真分數），再按「塗一格」越過 1！', '未满 1 整条（真分数），再按“涂一格”越过 1！', 'Less than 1 (proper fraction) — shade past 1!'));
 dualEl.innerHTML = '<div>' + main + '</div><div class="mfw-dual-sub">' + sub + '</div>';
 }
 function renderWall() {
 var html = '';
 var i, r;
 if (halfMarkEl) halfMarkEl.style.display = maxWholes === 1 ? '' : 'none';
 if (wholeMarksEl) {
 var wm = '';
 if (maxWholes > 1) {
 for (i = 1; i < maxWholes; i++) {
 wm += '<div class="mfw-whole-mark" style="left:' + ((i / maxWholes) * 100).toFixed(2) + '%"></div>';
 }
 }
 wholeMarksEl.innerHTML = wm;
 }
 function cells(nn, dd, live) {
 var bits = '', tot = dd * maxWholes, j;
 for (j = 0; j < tot; j++) {
 var on = j < nn ? ' on' : '';
 var sep = (maxWholes > 1 && (j + 1) % dd === 0 && j + 1 < tot) ? ' wsep' : '';
 if (live) {
 bits +=
 '<button type="button" class="mfw-cell' + on + sep + '"' +
 ' data-mfw-cell="' + j + '"' +
 ' aria-label="' + t('第 ', '第 ', 'Cell ') + (j + 1) + t(' 格', ' 格', '') + '"></button>';
 } else {
 bits += '<span class="mfw-cell' + on + sep + '" aria-hidden="true"></span>';
 }
 }
 return bits;
 }
 for (i = 0; i < layers.length; i++) {
 r = layers[i];
 html +=
 '<div class="mfw-row-wrap">' +
 '<div class="mfw-row-cap"><span>' + t('切開前（對齊）', '切开前（对齐）', 'Before extra cuts') + '</span>' +
 '<span class="mfw-frac-tag">' + (maxWholes > 1 ? fmtDual(r.n, r.d) : (r.n + '/' + r.d)) + '</span></div>' +
 '<div class="mfw-wall frozen" role="img" aria-label="' + t('上一層分數牆', '上一层分数墙', 'Previous wall layer') + '">' +
 cells(r.n, r.d, false) +
 '</div>' +
 '</div>';
 }
 html +=
 '<div class="mfw-row-wrap">' +
 '<div class="mfw-row-cap"><span>' + (layers.length ?
 t('這一層（格子變密）', '这一层（格子变密）', 'This layer (more cuts)') :
 t('這一層（點方格或按「塗一格」）', '这一层（点方格或按“涂一格”）', 'This layer (tap cells or Shade one)')) + '</span>' +
 '<span class="mfw-frac-tag">' + (maxWholes > 1 ? fmtDual(n, d) : (n + '/' + d)) + '</span></div>' +
 '<div class="mfw-wall live" data-mfw="wall" role="group" aria-label="' + t('等值分數牆', '等值分数墙', 'Equivalent fraction wall') + '">' +
 cells(n, d, true) +
 '</div>' +
 '</div>';
 layersEl.innerHTML = html;
 }
 function renderRibbon(st) {
 if (!ribbonEl) return;
 if (maxWholes > 1) {
 var chain3 = [], j;
 for (j = 0; j < layers.length; j++) {
 if (layers[j].n * d === n * layers[j].d) chain3.push(fmtDual(layers[j].n, layers[j].d));
 }
 var cur3 = fmtDual(n, d);
 if (!chain3.length || chain3[chain3.length - 1] !== cur3) chain3.push(cur3);
 ribbonEl.className = 'mfw-eq-ribbon' + (st.all ? ' ok' : '');
 ribbonEl.innerHTML =
 '<div class="mfw-eq-chain">' + (st.all ? '✨ ' : '') + chain3.join(t(' ＝ ', ' ＝ ', ' = ')) + '</div>' +
 '<div>' + (st.all
 ? t('切更密後，假分數、帶分數與 [0,3] 數線位置完全不變！', '切更密后，假分数、带分数与 [0,3] 数线位置完全不变！', 'More cuts — improper, mixed, and [0,3] line position stay identical!')
 : t('點「塗一格」或拖動數線圓珠，再按「×2 切細」驗證等值！', '点“涂一格”或拖动数线圆珠，再按“×2 切细”验证等值！', 'Shade or drag on [0,3], then tap "×2 cuts" to verify equivalence!')) + '</div>';
 return;
 }
 if (st.all) {
 var eqParts = [], i;
 for (i = 0; i < layers.length; i++) {
 if (layers[i].n * TARGET_D === TARGET_N * layers[i].d) eqParts.push(layers[i].n + '/' + layers[i].d);
 }
 var curStr = n + '/' + d;
 if (!eqParts.length || eqParts[eqParts.length - 1] !== curStr) eqParts.push(curStr);
 var moreHint = d * 2 <= MAX_DEN
 ? t('再按一次「×2 切細」看看還會變成幾分之幾！', '再按一次“×2 切细”看看还会变成几分之几！', 'Tap "×2 cuts" again to see another equivalent fraction!')
 : t('格子變密了，但塗色總長度完全一樣！', '格子变密了，但涂色总长度完全一样！', 'More cuts, exact same shaded length!');
 ribbonEl.className = 'mfw-eq-ribbon ok';
 ribbonEl.innerHTML =
 '<div class="mfw-eq-chain">✨ ' + eqParts.join(t(' ＝ ', ' ＝ ', ' = ')) + '</div>' +
 '<div>' + moreHint + '</div>';
 } else if (st.halfOk) {
 ribbonEl.className = 'mfw-eq-ribbon';
 ribbonEl.innerHTML =
 '<div class="mfw-eq-chain">' + n + '/' + d + '</div>' +
 '<div>' + t('已塗出一半！現在按「×2 切細」或「×3 切細」看看 →', '已涂出一半！现在按“×2 切细”或“×3 切细”看看 →', 'Half shaded! Now tap "×2 cuts" or "×3 cuts" →') + '</div>';
 } else if (n === 0) {
 ribbonEl.className = 'mfw-eq-ribbon';
 ribbonEl.innerHTML = t('先點「塗一格」，把左邊塗到中間紅虛線（1/2）', '先点“涂一格”，把左边涂到中间红虚线（1/2）', 'Tap "Shade one" to fill up to the red dashed half line (1/2)');
 } else {
 ribbonEl.className = 'mfw-eq-ribbon';
 ribbonEl.innerHTML =
 '<div class="mfw-eq-chain">' + n + '/' + d + '</div>' +
 '<div>' + t('還沒對齊中間紅虛線，再試按「塗一格」或「清一格」', '还没对齐中间红虚线，再试按“涂一格”或“清一格”', 'Not on the red half line yet — adjust with Shade / Clear') + '</div>';
 }
 }
 function renderLine() {
 var ticksList = (C && C.ticks) ? C.ticks(d, maxWholes) : [0, maxWholes];
 var tickHtml = '', i;
 for (i = 0; i < ticksList.length; i++) {
 var pct = (ticksList[i] / maxWholes) * 100;
 var isW = Math.abs(ticksList[i] - Math.round(ticksList[i])) < 0.001;
 tickHtml += '<span class="mfw-tick' + (isW ? ' whole' : '') + '" data-mfw-tick="' + ticksList[i] + '" style="left:' + pct.toFixed(3) + '%"></span>';
 }
 lineEl.innerHTML = tickHtml;
 if (endsEl) {
 if (maxWholes === 1) {
 endsEl.innerHTML = '<span class="mfw-end zero">0</span><span class="mfw-end half">1/2</span><span class="mfw-end one">1</span>';
 } else {
 var eh = '';
 for (i = 0; i <= maxWholes; i++) {
 var lp = (i / maxWholes) * 100;
 var ec = i === 0 ? 'mfw-end zero' : (i === maxWholes ? 'mfw-end one' : 'mfw-end');
 var stP = (i > 0 && i < maxWholes) ? ' style="left:' + lp.toFixed(2) + '%"' : '';
 eh += '<span class="' + ec + '"' + stP + '>' + i + '</span>';
 }
 endsEl.innerHTML = eh;
 }
 }
 beadEl.style.left = (pos() * 100).toFixed(3) + '%';
 beadEl.setAttribute('aria-valuemin', '0');
 beadEl.setAttribute('aria-valuemax', String(capN()));
 beadEl.setAttribute('aria-valuenow', String(n));
 }
 function syncChromeText() {
 if (titleEl) {
 titleEl.textContent = maxWholes > 1
 ? t('等值分數牆與 [0,3] 數線：假分數 ↔ 帶分數', '等值分数墙与 [0,3] 数线：假分数 ↔ 带分数', 'Equivalent wall & [0,3] line: improper ↔ mixed')
 : t('等值分數牆：切更密，一樣長！', '等值分数墙：切更密，一样长！', 'Equivalent fraction wall: more cuts, same length!');
 }
 if (hintEl) {
 hintEl.textContent = maxWholes > 1 ? t(HINT3_ZH, HINT3_SC, HINT3_EN) : t(HINT1_ZH, HINT1_SC, HINT1_EN);
 }
 var r1 = root.querySelector('[data-mfw-range="1"]');
 var r3 = root.querySelector('[data-mfw-range="3"]');
 if (r1) { r1.textContent = t('[0, 1] 等值半數', '[0, 1] 等值半数', '[0, 1] Half & Equiv'); r1.className = 'mfw-pill' + (maxWholes === 1 ? ' on' : ''); }
 if (r3) { r3.textContent = t('[0, 3] 假分數 ↔ 帶分數', '[0, 3] 假分数 ↔ 带分数', '[0, 3] Improper ↔ Mixed'); r3.className = 'mfw-pill' + (maxWholes === 3 ? ' on' : ''); }
 var denBtns = root.querySelectorAll('[data-mfw-den]');
 for (var di = 0; di < denBtns.length; di++) {
 var dv = Number(denBtns[di].getAttribute('data-mfw-den'));
 denBtns[di].className = 'mfw-pill' + (d === dv ? ' on' : '');
 }
 }
 function render() {
 var st = clueState();
 syncChromeText();
 renderDual();
 renderWall();
 renderRibbon(st);
 renderLine();
 renderClues(st);
 var maxCap = capN();
 plusBtn.disabled = n >= maxCap;
 minusBtn.disabled = n <= 0;
 var denCap = maxWholes > 1 ? 8 : MAX_DEN;
 x2Btn.disabled = d * 2 > denCap;
 x3Btn.disabled = d * 3 > denCap;
 plusBtn.className = 'mfw-btn' + (n === 0 ? ' pulse' : '');
 x2Btn.className = 'mfw-btn' + (st.halfOk && !st.renameOk && d * 2 <= denCap ? ' pulse' : '');
 if (completed) {
 msgEl.className = 'mfw-msg ok';
 msgEl.textContent = maxWholes > 1
 ? t('發現了！' + fmtDual(n, d) + ' 切更密後數值完全不變，數線圓珠始終停在同一點！', '发现了！' + fmtDual(n, d) + ' 切更密后数值完全不变，数线圆珠始终停在同一点！', 'Discovered! ' + fmtDual(n, d) + ' keeps the exact same value and line point when cut finer!')
 : t('發現了！分子與分母同時乘大，格子變密、長度完全不變，數線點也停在 1/2！', '发现了！分子与分母同时乘大，格子变密、长度完全不变，数线点也停在 1/2！', 'You discovered it! Multiplying top and bottom makes finer cuts while the length and number-line point stay at 1/2!');
 } else if (opts.compact) {
 msgEl.className = 'mfw-msg';
 msgEl.textContent = '';
 } else {
 msgEl.className = 'mfw-msg';
 msgEl.textContent = t('也可以直接拖動下方橙色圓珠，看分數條和數線同步移動。', '也可以直接拖动下方橙色圆珠，看分数条和数线同步移动。', 'You can also drag the orange bead below to see the bar and number line move together.');
 }
 }
 function constructComplete() {
 var st = clueState();
 if (!st.all || completed) return;
 completed = true;
 render();
 fire(root, eventKey, { type: 'complete', action: 'complete', n: n, d: d, maxWholes: maxWholes, construct: true });
 if (typeof opts.onDone === 'function') {
 try { opts.onDone({ n: n, d: d, maxWholes: maxWholes }); } catch (eCb) {}
 }
 }
 function setND(nn, dd, via) {
 if (dd < 1) dd = 1;
 if (dd > MAX_DEN) dd = MAX_DEN;
 var lim = dd * maxWholes;
 if (nn < 0) nn = 0;
 if (nn > lim) nn = lim;
 n = nn;
 d = dd;
 fire(root, eventKey, { type: 'adjust', n: n, d: d, via: via || 'step' });
 render();
 constructComplete();
 }
 function rename(k) {
 var denCap = maxWholes > 1 ? 8 : MAX_DEN;
 if (d * k > denCap) return;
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
 var ratio = (x - rect.left) / rect.width;
 var tick = (C && C.snapTick) ? C.snapTick(ratio, d, maxWholes) : Math.round(ratio * d * maxWholes);
 var lim = capN();
 if (tick < 0) tick = 0;
 if (tick > lim) tick = lim;
 return tick;
 }
 function onMove(ev) {
 if (!dragging) return;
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
 if (!cell) return;
 setND(Number(cell.getAttribute('data-mfw-cell')) + 1, d, 'tap-cell');
 });
 root.addEventListener('click', function (ev) {
 var rb = ev.target && ev.target.closest ? ev.target.closest('[data-mfw-range]') : null;
 if (rb) {
 var nr = Number(rb.getAttribute('data-mfw-range'));
 if (nr !== maxWholes) {
 maxWholes = nr;
 layers = [];
 expanded = false;
 completed = false;
 d = maxWholes > 1 ? 4 : 2;
 n = maxWholes > 1 ? 5 : 0;
 render();
 fire(root, eventKey, { type: 'range', maxWholes: maxWholes });
 }
 return;
 }
 var db = ev.target && ev.target.closest ? ev.target.closest('[data-mfw-den]') : null;
 if (db) {
 var nd = Number(db.getAttribute('data-mfw-den'));
 layers = [];
 expanded = false;
 completed = false;
 d = nd;
 n = maxWholes > 1 ? (nd + 1) : 1;
 render();
 fire(root, eventKey, { type: 'denom', d: d });
 }
 });
 beadEl.addEventListener('pointerdown', startDrag);
 beadEl.addEventListener('mousedown', startDrag);
 beadEl.addEventListener('touchstart', startDrag, { passive: false });
 beadEl.addEventListener('keydown', function (ev) {
 var key = ev.key;
 if (key === 'ArrowRight' || key === 'ArrowUp') { ev.preventDefault(); setND(n + 1, d, 'key'); }
 else if (key === 'ArrowLeft' || key === 'ArrowDown') { ev.preventDefault(); setND(n - 1, d, 'key'); }
 else if (key === 'Home') { ev.preventDefault(); setND(0, d, 'key'); }
 else if (key === 'End') { ev.preventDefault(); setND(capN(), d, 'key'); }
 });
 plusBtn.addEventListener('click', function () { setND(n + 1, d, 'plus'); });
 minusBtn.addEventListener('click', function () { setND(n - 1, d, 'minus'); });
 x2Btn.addEventListener('click', function () { rename(2); });
 x3Btn.addEventListener('click', function () { rename(3); });
 resetBtn.addEventListener('click', function () {
 n = maxWholes > 1 ? 5 : 0;
 d = maxWholes > 1 ? 4 : 2;
 expanded = false;
 completed = false;
 layers = [];
 render();
 fire(root, eventKey, { type: 'reset' });
 });
 function relocalize() {
 plusBtn.textContent = t('塗一格', '涂一格', 'Shade one');
 minusBtn.textContent = t('清一格', '清一格', 'Clear one');
 x2Btn.textContent = t('×2 切細', '×2 切细', '×2 cuts');
 x3Btn.textContent = t('×3 切細', '×3 切细', '×3 cuts');
 resetBtn.textContent = t('重新開始', '重新开始', 'Start again');
 beadEl.setAttribute('aria-label', t('拖珠子對齊格子', '拖珠子对齐格子', 'Drag the bead to snap to a tick'));
 render();
 }
 if (window.MathLanternPaneCore && MathLanternPaneCore.bindRelocalize) {
 MathLanternPaneCore.bindRelocalize(root, '_mfwLangFn', relocalize);
 }
 render();
 fire(root, eventKey, { type: 'mount' });
 return { reset: function () { resetBtn.click(); }, el: root, constructComplete: constructComplete, relocalize: relocalize };
 }
 return { mount: mount, injectCSS: injectCSS };
})();
