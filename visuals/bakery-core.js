/**
 * bakery-core.js — 通分烘焙坊核心邏輯（5N2）。
 *
 * 提供異分母分數加減所需的最小公倍數、等值分數與約分工具。
 */
window.MathBakeryCore = (function () {
 'use strict';
 function int(v) {
 return Math.floor(Number(v) || 0);
 }
 function gcd(a, b) {
 a = Math.abs(int(a));
 b = Math.abs(int(b));
 if (a === 0 && b === 0) return 1;
 while (b) {
 var t = b;
 b = a % b;
 a = t;
 }
 return a || 1;
 }
 function lcm(a, b) {
 a = Math.abs(int(a));
 b = Math.abs(int(b));
 if (!a || !b) return 0;
 return Math.abs(a / gcd(a, b) * b);
 }
 function lcmMany(arr) {
 if (!arr || !arr.length) return 1;
 var out = Math.abs(int(arr[0]));
 for (var i = 1; i < arr.length; i++) out = lcm(out, arr[i]);
 return out;
 }
 function simplify(n, d) {
 n = int(n);
 d = int(d);
 if (d === 0) d = 1;
 if (d < 0) { n = -n; d = -d; }
 var g = gcd(n, d);
 return { n: n / g, d: d / g };
 }
 function toEquiv(n, d, commonDen) {
 n = int(n);
 d = int(d);
 commonDen = int(commonDen);
 if (d <= 0 || commonDen <= 0) return null;
 if (commonDen % d !== 0) return null;
 var k = commonDen / d;
 return { n: n * k, d: commonDen };
 }
 function isCommonMultiple(d1, d2, m) {
 d1 = int(d1);
 d2 = int(d2);
 m = int(m);
 return d1 > 0 && d2 > 0 && m > 0 && m % d1 === 0 && m % d2 === 0;
 }
 function multiplesUpTo(d, max) {
 d = int(d);
 max = int(max);
 var out = [];
 if (d <= 0 || max < d) return out;
 for (var v = d; v <= max; v += d) out.push(v);
 return out;
 }
 function suggestChoices(d1, d2) {
 d1 = Math.abs(int(d1));
 d2 = Math.abs(int(d2));
 if (!d1 || !d2) return [];
 var base = lcm(d1, d2);
 var limit = Math.max(24, Math.min(36, base * 2));
 if (base > limit) limit = base;
 var chosen = [];
 var seen = {};
 var maxOrig = Math.max(d1, d2);
 function add(v) {
 v = int(v);
 if (v <= 1 || v > limit || seen[v] || chosen.length >= 6) return;
 seen[v] = true;
 chosen.push(v);
 }
 // 1. Always include the LCM and one larger common multiple so kids see any common multiple works.
 add(base);
 add(base * 2);
 // 2. Include the classic naive-sum misconception (d1 + d2) when distinct.
 if (d1 + d2 > maxOrig) add(d1 + d2);
 // 3. Include single-side multiples so kids can test & see why only one bar divides evenly.
 var a = multiplesUpTo(d1, limit);
 var b = multiplesUpTo(d2, limit);
 var i;
 for (i = 1; i < a.length && chosen.length < 5; i++) {
 if (a[i] > maxOrig && a[i] !== base && a[i] !== base * 2) { add(a[i]); break; }
 }
 for (i = 1; i < b.length && chosen.length < 6; i++) {
 if (b[i] > maxOrig && b[i] !== base && b[i] !== base * 2) { add(b[i]); break; }
 }
 for (i = 1; i < a.length && chosen.length < 6; i++) {
 if (a[i] > maxOrig) add(a[i]);
 }
 for (i = 1; i < b.length && chosen.length < 6; i++) {
 if (b[i] > maxOrig) add(b[i]);
 }
 add(base - 1);
 add(base + 1);
 add(base * 3);
 for (i = 2; i <= limit && chosen.length < 6; i++) add(i);
 return chosen.sort(function (x, y) { return x - y; });
 }
 function compute(aN, aD, bN, bD, op) {
 aN = int(aN);
 aD = int(aD);
 bN = int(bN);
 bD = int(bD);
 if (aD <= 0 || bD <= 0 || (op !== '+' && op !== '-')) return null;
 var common = lcm(aD, bD);
 var aEq = toEquiv(aN, aD, common);
 var bEq = toEquiv(bN, bD, common);
 if (!aEq || !bEq) return null;
 var resultN = op === '+' ? aEq.n + bEq.n : aEq.n - bEq.n;
 if (op === '-' && resultN < 0) return null;
 var resultD = common;
 return {
 common: common,
 aEq: aEq,
 bEq: bEq,
 resultN: resultN,
 resultD: resultD,
 simplified: simplify(resultN, resultD)
 };
 }
 function isSC() {
 try {
 if (window.HKCi18n && HKCi18n.isSC) return !!HKCi18n.isSC();
 if (window.UnitCommon && UnitCommon.isSC) return !!UnitCommon.isSC();
 var v = String(localStorage.getItem('lang') || '').toLowerCase();
 return v === 'sc' || v === 'cn' || v === 'zh-cn' || v === 'zh-hans';
 } catch (e) { return false; }
 }
 function isEN() {
 try {
 if (window.HKCi18n && HKCi18n.isEN) return !!HKCi18n.isEN();
 if (window.UnitCommon && UnitCommon.isEN) return !!UnitCommon.isEN();
 var v = String(localStorage.getItem('lang') || '').toLowerCase();
 return v === 'en' || v.indexOf('en-') === 0;
 } catch (e) { return false; }
 }
 function toSC(s) {
 if (typeof s !== 'string') return s;
 if (window.L10nTcSc && L10nTcSc.toSc) s = L10nTcSc.toSc(s);
 return s.replace(/分數/g, '分数').replace(/條/g, '条').replace(/兩/g, '两').replace(/個/g, '个').replace(/點/g, '点').replace(/選/g, '选').replace(/這/g, '这').replace(/還/g, '还').replace(/題/g, '题').replace(/錯/g, '错').replace(/對/g, '对').replace(/與/g, '与').replace(/為/g, '为').replace(/圖/g, '图').replace(/數/g, '数').replace(/減/g, '减').replace(/約/g, '约').replace(/簡/g, '简').replace(/連/g, '连').replace(/勝/g, '胜').replace(/開/g, '开').replace(/請/g, '请').replace(/齊/g, '齐').replace(/後/g, '后').replace(/應/g, '应').replace(/該/g, '该').replace(/樣/g, '样').replace(/組/g, '组').replace(/計/g, '计').replace(/確/g, '确').replace(/認/g, '认').replace(/沒/g, '没').replace(/變/g, '变').replace(/盡/g, '尽').replace(/進/g, '进').replace(/線/g, '线').replace(/給/g, '给').replace(/塗/g, '涂').replace(/們/g, '们').replace(/「/g, '“').replace(/」/g, '”');
 }
 function t(zh, sc2, en) {
 if (isSC() && !sc2) sc2 = toSC(zh);
 if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc2, en);
 if (isEN()) return (en != null && en !== '') ? en : zh;
 if (isSC()) return sc2 || toSC(zh);
 return zh;
 }
 function resolveRoot(root) {
 return !root ? null : (typeof root === 'string' ? document.getElementById(root) : root);
 }
 function esc(s) {
 return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
 return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
 });
 }
 function sfx(k,h){try{var S=window.HKCSFX,m=(k==='wrong'||k==='shake')?'soft_nudge':k;if(S){if(m==='tick'&&S.playTick)S.playTick();else if(S.play)S.play(m);if(h&&S.haptic)S.haptic(h==='error'?'light':h);}}catch(e){}}
 function fire(root, eventKey, actionOrDetail, detail) {
 var d = (typeof actionOrDetail === 'string') ? (detail || {}) : (actionOrDetail || {});
 if (typeof actionOrDetail === 'string') d.action = actionOrDetail;
 try { if (root && root.dispatchEvent) root.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: d })); } catch (e0) {}
 try { if (typeof document !== 'undefined' && document.dispatchEvent) document.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: d })); } catch (e1) {}
 try { if (window.EventTracker && EventTracker.log) EventTracker.log(eventKey, d); } catch (e2) {}
 }
 function bindLang(root, fn) {
 if (window.HKCi18n && HKCi18n.bindWrittenLang) HKCi18n.bindWrittenLang(root, fn);
 else { try { document.addEventListener('writtenLangRelocalize', fn); } catch (e) {} }
 }
 function injectCSS(id, text) {
 if (typeof document === 'undefined' || !document.head) return;
 if (!document.getElementById('mathBakeryCoreCSS')) {
 var b = document.createElement('style');
 b.id = 'mathBakeryCoreCSS';
 b.textContent = '.bk-streak{display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;background:linear-gradient(135deg,#fff3cd,#ffe082);color:#92400e;border:1px solid #f59e0b;font-size:.78rem;font-weight:900}.bk-streak[hidden]{display:none!important}';
 document.head.appendChild(b);
 }
 if (id && text && !document.getElementById(id)) {
 var c = document.createElement('style');
 c.id = id;
 c.textContent = text;
 document.head.appendChild(c);
 }
 }
 return {
 gcd: gcd, lcm: lcm, lcmMany: lcmMany, simplify: simplify, toEquiv: toEquiv,
 isCommonMultiple: isCommonMultiple, multiplesUpTo: multiplesUpTo,
 suggestChoices: suggestChoices, compute: compute,
 isSC: isSC, isEN: isEN, toSC: toSC, t: t, resolveRoot: resolveRoot,
 esc: esc, sfx: sfx, fire: fire, bindLang: bindLang, injectCSS: injectCSS
 };
})();
