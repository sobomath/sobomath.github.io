/**
 * geo-board.js — MathGeoBoard：共用幾何畫板（Wave 1 P0 + Wave 2）
 *
 * Modes:
 *  - cut_discard      哪個做法改變總面積／丟掉一塊
*  - conserve_compare 原圖 → 拼成 L，面積守恆
*  - peri_internal    內部相貼邊：面積不變、周界要扣
*  - height_slant     垂直高 vs 斜邊（5M1）
*  - mirror_draw      軸對稱鏡像塗格（6S1）
*
* P0 UX: first-drag coach, target ghost, misconception overlays, 44px touch targets.
*
* MathGeoBoard.mount({ root, mode?, challenges?, startIndex?, eventKey?, skillId? })
* Also: MathGeoBoard.mountPack({ root, eventKey? }) — visual.html 全模式題包
*/
window.MathGeoBoard = (function () {
'use strict';
function isSC() {
try {
if (window.UnitCommon && UnitCommon.isSC) return UnitCommon.isSC();
return localStorage.getItem('lang') === 'sc';
} catch (e) {
return false;
}
}
function resolveRoot(root) {
if (!root) return null;
if (typeof root === 'string') return document.getElementById(root);
return root;
}
function injectCSS() {
if (document.getElementById('mathGeoBoardCSS')) return;
var css = document.createElement('style');
css.id = 'mathGeoBoardCSS';
css.textContent =
'.gb-mount{margin:12px 0;padding:13px;border-radius:16px;background:linear-gradient(155deg,rgba(21,101,192,.1),rgba(255,248,225,.92));border:1.5px solid rgba(21,101,192,.28)}' +
'.gb-title{font-weight:900;color:#0d2137;margin-bottom:4px}' +
'.gb-cap{font-size:.88rem;font-weight:800;color:#5a4634;line-height:1.45;margin-bottom:8px}' +
'.gb-qmeta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:8px 0}' +
'.gb-qnum{font-weight:900;color:#1565c0;font-size:.9rem}' +
'.gb-streak{display:none;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;background:linear-gradient(135deg,#fff8e1,#ffe082);border:1.5px solid #ffb300;color:#8a5a00;font-weight:900;font-size:.8rem}' +
'.gb-streak.show{display:inline-flex}' +
'.gb-scale{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#e3f2fd;border:1.5px solid #90caf9;font-weight:900;font-size:.82rem;color:#0d47a1}' +
'.gb-scale-swatch{width:14px;height:14px;border:1.5px solid #1565c0;background:rgba(100,149,237,.4);border-radius:2px}' +
'.gb-prompt{margin:8px 0 10px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#e3f2fd,#fff8e1);border:2px solid #90caf9;text-align:center;font-weight:900;font-size:1.02rem;color:#143a57;line-height:1.4}' +
'.gb-tools{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 8px}' +
'.gb-tool{min-height:44px;min-width:44px;padding:10px 14px;border-radius:12px;border:2px solid #90caf9;background:#fff;font-weight:900;color:#143a57;cursor:pointer;font-size:.9rem;touch-action:manipulation}' +
'.gb-tool.is-on{background:#1565c0;border-color:#0d47a1;color:#fff}' +
'.gb-tool.is-pick{background:#fff3e0;border-color:#ffb74d}' +
'.gb-tool.is-pick.is-on{background:#ef6c00;border-color:#e65100;color:#fff}' +
'.gb-tool[aria-pressed="true"]{box-shadow:inset 0 0 0 2px rgba(13,71,161,.35)}' +
'.gb-panels{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-start}' +
'.gb-panel{flex:1 1 160px;max-width:240px;text-align:center}' +
'.gb-panel.is-editable .gb-panel-label{color:#0d47a1}' +
'.gb-panel-label{font-weight:900;font-size:.82rem;color:#5a4634;margin-bottom:4px}' +
'.gb-canvas-wrap{position:relative;max-width:100%;margin:0 auto;padding:4px}' +
'.gb-canvas-wrap.is-editable{border-radius:14px;box-shadow:0 0 0 3px rgba(255,183,77,.55);animation:gbPulse 1.6s ease-in-out infinite}' +
'.gb-canvas-wrap.is-editable.has-drawn{box-shadow:0 0 0 2px rgba(21,101,192,.35);animation:none}' +
'@keyframes gbPulse{0%,100%{box-shadow:0 0 0 3px rgba(255,183,77,.4)}50%{box-shadow:0 0 0 5px rgba(255,183,77,.75)}}' +
'.gb-canvas{display:block;width:100%;max-width:360px;height:auto;margin:0 auto;border:2px solid #b0bec5;border-radius:10px;background:#fafafa;cursor:crosshair;touch-action:none;user-select:none;-webkit-user-select:none}' +
'.gb-canvas.is-locked{cursor:default}' +
'.gb-coach{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.92);border:2px solid #ffb74d;font-weight:900;font-size:.88rem;color:#e65100;pointer-events:none;animation:gbBob 1.2s ease-in-out infinite}' +
'.gb-coach.hidden{display:none}' +
'.gb-coach-hand{font-size:1.4rem;line-height:1}' +
'@keyframes gbBob{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,calc(-50% - 6px))}}' +
'.gb-delta{display:inline-block;margin-top:4px;padding:3px 10px;border-radius:999px;font-size:.82rem;font-weight:900}' +
'.gb-delta.need{background:#fff3e0;color:#e65100}' +
'.gb-delta.over{background:#ffebee;color:#c62828}' +
'.gb-delta.ok{background:#e8f5e9;color:#2e7d32}' +
'.gb-result{margin-top:10px;font-size:.98rem;font-weight:800;text-align:center;color:#143a57;line-height:1.55;min-height:2.4em}' +
'.gb-feedback{margin-top:6px;text-align:center;font-weight:800;font-size:.95rem;min-height:1.4em}' +
'.gb-answer{display:none;margin-top:8px;padding:10px;border-radius:12px;background:#e8f5e9;border:1.5px solid #81c784;color:#1b5e20;font-weight:800;font-size:.9rem;line-height:1.45;text-align:center}' +
'.gb-answer.show{display:block}' +
'.gb-actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:10px}' +
'.gb-actions .btn-primary,.gb-actions .btn-secondary{min-height:44px;min-width:44px;padding:10px 16px;touch-action:manipulation}' +
'.gb-mount.is-quiz{margin:8px 0;padding:10px;max-width:100%}' +
'.gb-mount.is-quiz .gb-title{font-size:.98rem}' +
'.gb-mount.is-quiz .gb-cap{font-size:.82rem;margin-bottom:6px}' +
'.gb-mount.is-quiz .gb-qnum{display:none}' +
'.gb-mount.is-quiz .gb-prompt{font-size:.95rem;padding:10px 12px}' +
'.gb-mount.is-quiz .gb-canvas{max-width:min(360px,100%)}' +
'.gb-mount.is-quiz [data-gb="reveal"],.gb-mount.is-quiz [data-gb="next"]{display:none!important}' +
'.qe-visual .gb-mount{box-shadow:none}' +
'.gb-mount[data-gb-wave="1"]{--gb-touch:44px}';
document.head.appendChild(css);
}
function fire(root, eventKey, detail) {
try { root.dispatchEvent(new CustomEvent(eventKey, { bubbles: true, detail: detail || {} })); } catch (e0) {}
try { if (window.EventTracker) EventTracker.log(eventKey, detail || {}); } catch (e1) {}
}
function sfx(n, h) {
var m = (n === 'wrong' || n === 'shake') ? 'soft_nudge' : n;
try { if (window.HKCSFX && HKCSFX.play) HKCSFX.play(m); } catch (e0) {}
try { if (h && window.HKCSFX && HKCSFX.haptic) HKCSFX.haptic(h === 'error' ? 'light' : h); } catch (e1) {}
}
function cellKey(x, y) { return x + ',' + y; }
function rectCells(x0, y0, w, h) {
var out = {};
for (var y = 0; y < h; y++) {
for (var x = 0; x < w; x++) {
out[cellKey(x0 + x, y0 + y)] = { x: x0 + x, y: y0 + y };
}
}
return out;
}
function lShapeCells(area, cols, rows) {
var out = {};
function put(x, y) {
if (x >= 0 && y >= 0 && x < cols && y < rows && !out[cellKey(x, y)]) {
out[cellKey(x, y)] = { x: x, y: y };
return true;
}
return false;
}
var stemW = 2;
var maxStemH = Math.min(rows, Math.floor((area - 1) / stemW));
var stemH = Math.max(2, maxStemH);
while (stemW * stemH >= area && stemH > 2) stemH--;
var n = 0;
for (var y = 0; y < stemH && n < area; y++) {
for (var sx = 0; sx < stemW && n < area; sx++) {
if (put(sx, y)) n++;
}
}
var footY = Math.max(0, stemH - 1);
for (var x = stemW; n < area && x < cols; x++) {
if (put(x, footY)) n++;
}
for (var yy = rows - 1; n < area && yy >= 0; yy--) {
for (var xx = 0; n < area && xx < cols; xx++) {
if (put(xx, yy)) n++;
}
}
return out;
}
function measureShape(src) {
src = src || {};
var keys = Object.keys(src);
if (!keys.length) {
return { count: 0, w: 0, h: 0, peri: 0, isRect: false, internalEdges: 0 };
}
var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
var peri = 0;
var internal = 0;
function filled(x, y) { return !!src[cellKey(x, y)]; }
for (var i = 0; i < keys.length; i++) {
var p = src[keys[i]];
if (p.x < minX) minX = p.x;
if (p.y < minY) minY = p.y;
if (p.x > maxX) maxX = p.x;
if (p.y > maxY) maxY = p.y;
if (!filled(p.x - 1, p.y)) peri++; else internal++;
if (!filled(p.x + 1, p.y)) peri++; else internal++;
if (!filled(p.x, p.y - 1)) peri++; else internal++;
if (!filled(p.x, p.y + 1)) peri++; else internal++;
}
internal = Math.floor(internal / 2);
var w = maxX - minX + 1;
var h = maxY - minY + 1;
var count = keys.length;
var isRect = count === w * h;
if (isRect) {
for (var y = minY; y <= maxY && isRect; y++) {
for (var x = minX; x <= maxX; x++) {
if (!filled(x, y)) { isRect = false; break; }
}
}
}
return { count: count, w: w, h: h, peri: peri, isRect: isRect, internalEdges: internal, minX: minX, minY: minY, maxX: maxX, maxY: maxY };
}
function cloneCells(src) {
var out = {};
Object.keys(src || {}).forEach(function (k) {
out[k] = { x: src[k].x, y: src[k].y };
});
return out;
}
function cellsFromList(list) {
var out = {};
(list || []).forEach(function (c) {
out[cellKey(c.x, c.y)] = { x: c.x, y: c.y };
});
return out;
}
function mirrorCell(x, y, axis, axisAt) {
if (axis === 'h') return { x: x, y: 2 * axisAt - 1 - y };
return { x: 2 * axisAt - 1 - x, y: y };
}
function mirrorMap(seedMap, axis, axisAt) {
var out = {};
Object.keys(seedMap || {}).forEach(function (k) {
var c = seedMap[k];
var m = mirrorCell(c.x, c.y, axis, axisAt);
out[cellKey(m.x, m.y)] = m;
});
return out;
}
function paraShapeCells(base, height, ox, oy) {
var out = {};
for (var r = 0; r < height; r++) {
var x0 = ox + (height - 1 - r);
for (var c = 0; c < base; c++) {
out[cellKey(x0 + c, oy + r)] = { x: x0 + c, y: oy + r };
}
}
return out;
}
function verticalCells(x, y0, h) {
var out = {};
for (var i = 0; i < h; i++) out[cellKey(x, y0 + i)] = { x: x, y: y0 + i };
return out;
}
function slantEdgeCells(base, height, ox, oy) {
var out = {};
for (var r = 0; r < height; r++) {
var x = ox + (height - 1 - r);
out[cellKey(x, oy + r)] = { x: x, y: oy + r };
}
return out;
}
function honestAreaGeom(ch) {
ch = ch || {};
var b = ch.base || 4;
var h = ch.height || 3;
var isTri = ch.shape === 'tri';
var ox = ch.ox != null ? ch.ox : (isTri ? 2 : 1);
var oy = ch.oy != null ? ch.oy : 1;
var hx = ch.heightX != null ? ch.heightX : (isTri ? ox + b / 2 : ox + Math.max(1, h - 1));
if (isTri) {
var tipX = ch.variant === 'obtuse' ? (ox + b + 2) : (ox + b / 2);
return {
kind: 'tri',
extA: ch.variant === 'obtuse' ? { x: ox + b, y: oy + h } : null,
extB: ch.variant === 'obtuse' ? { x: tipX, y: oy + h } : null,
pts: [
{ x: ox, y: oy + h },
{ x: ox + b, y: oy + h },
{ x: tipX, y: oy }
],
baseA: { x: ox, y: oy + h },
baseB: { x: ox + b, y: oy + h },
slantA: { x: tipX, y: oy },
slantB: { x: ox + b, y: oy + h },
slant2A: { x: tipX, y: oy },
slant2B: { x: ox, y: oy + h },
heightA: { x: tipX, y: oy },
heightB: { x: tipX, y: oy + h }
};
}
var shear = Math.max(1, h - 1);
var topL = ox + shear;
var topR = ox + shear + b;
var heightX = hx + 0.5;
if (heightX <= topL) heightX = topL + 0.35;
if (heightX >= topR) heightX = topR - 0.35;
return {
kind: 'para',
pts: [
{ x: topL, y: oy },
{ x: topR, y: oy },
{ x: ox + b, y: oy + h },
{ x: ox, y: oy + h }
],
baseA: { x: ox, y: oy + h },
baseB: { x: ox + b, y: oy + h },
slantA: { x: topL, y: oy },
slantB: { x: ox, y: oy + h },
slant2A: { x: topR, y: oy },
slant2B: { x: ox + b, y: oy + h },
heightA: { x: heightX, y: oy },
heightB: { x: heightX, y: oy + h }
};
}
function drawHonestAreaShape(ctx, ch, gs, opts) {
opts = opts || {};
var g = honestAreaGeom(ch);
function px(p) { return { x: p.x * gs, y: p.y * gs }; }
var pts = g.pts.map(px);
ctx.save();
ctx.beginPath();
ctx.moveTo(pts[0].x, pts[0].y);
for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
ctx.closePath();
ctx.fillStyle = opts.fill || 'rgba(144,202,249,.42)';
ctx.strokeStyle = opts.stroke || '#1565c0';
ctx.lineWidth = 2.5;
ctx.lineJoin = 'round';
ctx.fill();
ctx.stroke();
function strokeSeg(a, b, color, width, dash) {
var A = px(a);
var B = px(b);
ctx.beginPath();
ctx.moveTo(A.x, A.y);
ctx.lineTo(B.x, B.y);
ctx.strokeStyle = color;
ctx.lineWidth = width;
ctx.lineCap = 'round';
ctx.setLineDash(dash || []);
ctx.stroke();
ctx.setLineDash([]);
}
var hi = opts.highlight;
if (opts.drawBase !== false) {
strokeSeg(g.baseA, g.baseB, hi === 'base' ? '#0d47a1' : '#1565c0', hi === 'base' ? 5 : 3.2);
if (g.extA && g.extB) strokeSeg(g.extA, g.extB, '#1565c0', 2, [4, 4]);
}
if (opts.drawSlant !== false) {
var sw = hi === 'slant' ? 5 : 3.2;
var sc = hi === 'slant' ? '#b71c1c' : '#ef6c00';
strokeSeg(g.slantA, g.slantB, sc, sw, [7, 4]);
if (g.slant2A) strokeSeg(g.slant2A, g.slant2B, sc, sw, [7, 4]);
}
if (opts.drawHeight) {
var hw = (hi === 'height') ? 5 : 2.8;
var hc = (hi === 'height') ? '#1b5e20' : '#2e7d32';
strokeSeg(g.heightA, g.heightB, hc, hw, [5, 4]);
var foot = px(g.heightB);
var midBase = ((g.baseA.x + g.baseB.x) / 2);
var inward = g.heightB.x >= midBase ? -1 : 1;
var mark = Math.max(8, gs * 0.38);
ctx.strokeStyle = hc;
ctx.lineWidth = 1.8;
ctx.lineCap = 'butt';
ctx.beginPath();
ctx.moveTo(foot.x, foot.y - mark);
ctx.lineTo(foot.x + inward * mark, foot.y - mark);
ctx.lineTo(foot.x + inward * mark, foot.y);
ctx.stroke();
}
ctx.restore();
return g;
}
var PACKS = {
cut_discard: [
{
kind: 'scenario',
area: 12,
cols: 4,
rows: 3,
promptZh: '哪個做法會讓總面積改變？點選後按「檢查答案」。',
promptSc: '哪个做法会让总面积改变？点选后按“检查答案”。',
promptEn: 'Which action changes the total area? Choose one, then tap Check answer.',
options: [
{ id: 'halves', zh: '切成兩等份', sc: '切成两等份', en: 'Cut into two equal parts', areaChanges: false },
{ id: 'rejoin', zh: '切開再全部拼回', sc: '切开再全部拼回', en: 'Cut and join all pieces back', areaChanges: false },
{ id: 'discard', zh: '切開後丟掉一塊', sc: '切开后丢掉一块', en: 'Cut and discard one piece', areaChanges: true },
{ id: 'diag', zh: '沿對角線分割', sc: '沿对角线分割', en: 'Cut along a diagonal', areaChanges: false }
],
correctId: 'discard',
answerZh: '答案：切開後丟掉一塊會改變總面積（少了那一塊）。其他只是分割／拼回，格數不變。',
answerSc: '答案：切开后丢掉一块会改变总面积（少了那一块）。其他只是分割／拼回，格数不变。',
answerEn: 'Answer: discarding a piece after cutting changes total area (that piece is lost). Cutting and rejoining alone keeps the square count.'
},
{
kind: 'erase_practice',
area: 12,
cols: 4,
rows: 3,
discard: 3,
promptZh: '原圖 12 格。拖曳擦掉 3 格（丟掉一塊）。剩下應是幾格？',
promptSc: '原图 12 格。拖曳擦掉 3 格（丢掉一块）。剩下应是几格？',
promptEn: 'Original: 12 squares. Rub out 3 (discard a piece). How many should remain?',
expectCount: 9,
answerZh: '示範：擦掉 3 格後剩 9 格——丟掉一塊會讓面積變小。',
answerSc: '示范：擦掉 3 格后剩 9 格——丢掉一块会让面积变小。',
answerEn: 'Model: 12 − 3 = 9 squares — discarding reduces area.'
}
],
conserve_compare: [
{
kind: 'paint_l',
area: 12,
cols: 6,
rows: 5,
requireNonRect: true,
promptZh: '原圖 12 格，分割後拼成 L 形（不重疊）。請在右格拖出 12 格的非長方形。',
promptSc: '原图 12 格，分割后拼成 L 形（不重叠）。请在右格拖出 12 格的非长方形。',
promptEn: 'Original 12 squares, tiled as an L (no overlap). Drag a non-rectangle of 12 squares on the right.',
answerZh: '示範答案：L 形仍是 12 格——分割拼砌（不重疊、不丟掉）總面積不變。',
answerSc: '示范答案：L 形仍是 12 格——分割拼砌（不重叠、不丢掉）总面积不变。',
answerEn: 'Model: L-shape still 12 squares — cut and tile without overlap or loss keeps area.'
},
{
kind: 'paint_l',
area: 8,
cols: 5,
rows: 4,
requireNonRect: true,
promptZh: '原圖 8 格，拼成 L 形（不重疊）。L 形應有多少格？在右格畫出。',
promptSc: '原图 8 格，拼成 L 形（不重叠）。L 形应有多少格？在右格画出。',
promptEn: 'Original 8 squares, L-shape (no overlap). How many squares in the L? Draw on the right.',
answerZh: '示範：仍是 8 格。常見錯：以為變成一半（4）或乘 2（16）。',
answerSc: '示范：仍是 8 格。常见错：以为变成一半（4）或乘 2（16）。',
answerEn: 'Model: still 8 squares. Common mistake: halving to 4 or doubling to 16.'
},
{
kind: 'paint_l',
area: 16,
cols: 6,
rows: 5,
requireNonRect: false,
promptZh: '原圖 16 格，任意拼砌成新形（可 L 形）。格數必須仍是 16。',
promptSc: '原图 16 格，任意拼砌成新形（可 L 形）。格数必须仍是 16。',
promptEn: 'Original 16 squares — tile any new shape (e.g. L). Count must stay 16.',
answerZh: '示範：16 格守恆。形狀可變，鋪滿格數不變。',
answerSc: '示范：16 格守恒。形状可变，铺满格数不变。',
answerEn: 'Model: 16 squares conserved. Shape can change; covered count does not.'
}
],
peri_internal: [
{
kind: 'join_demo',
promptZh: '內部相貼邊對面積與周界的影響？先看兩塊分開，再按「相貼」觀察。',
promptSc: '内部相贴边对面积与周界的影响？先看两块分开，再按“相贴”观察。',
promptEn: 'How do internal joined edges affect area and perimeter? See pieces apart, then tap Join.',
a: { x: 1, y: 1, w: 3, h: 2 },
b: { x: 5, y: 1, w: 3, h: 2 },
joinDx: -1,
answerZh: '答案：面積不變；周界要扣掉內部相貼邊（每邊相貼扣 2）。',
answerSc: '答案：面积不变；周界要扣掉内部相贴边（每边相贴扣 2）。',
answerEn: 'Answer: area unchanged; perimeter deducts internal joined edges (2 per joined edge).',
correctChoice: 'area_same_peri_down'
},
{
kind: 'choice',
promptZh: '兩個全等長方形左右相貼拼成更大長方形時？',
promptSc: '两个全等长方形左右相贴拼成更大长方形时？',
promptEn: 'Two identical rectangles joined side by side into a larger rectangle?',
a: { x: 1, y: 1, w: 2, h: 3 },
b: { x: 4, y: 1, w: 2, h: 3 },
joinDx: -1,
options: [
{ id: 'both_up', zh: '面積和周界都變大', sc: '面积和周界都变大', en: 'Both area and perimeter increase' },
{ id: 'area_same_peri_down', zh: '面積不變；周界要扣掉內部邊', sc: '面积不变；周界要扣掉内部边', en: 'Area unchanged; perimeter deducts internal edges' },
{ id: 'both_same', zh: '兩者都不變', sc: '两者都不变', en: 'Neither changes' },
{ id: 'area_only', zh: '只影響面積', sc: '只影响面积', en: 'Only area is affected' }
],
correctId: 'area_same_peri_down',
answerZh: '答案：相貼後總面積仍是兩塊之和；周界比分開時短，因為內部邊不算。',
answerSc: '答案：相贴后总面积仍是两块之和；周界比分开时短，因为内部边不算。',
answerEn: 'Answer: joined area is still the sum of both; perimeter is shorter than apart because internal edges are not counted.'
},
{
kind: 'paint_join',
area: 12,
cols: 6,
rows: 4,
promptZh: '拖出一個 12 格圖形。觀察：面積＝格數；周界只計外圍（內部邊已自動扣）。',
promptSc: '拖出一个 12 格图形。观察：面积＝格数；周界只计外围（内部边已自动扣）。',
promptEn: 'Drag a 12-square shape. Area = square count; perimeter is outer edge only (internal edges deducted).',
expectCount: 12,
answerZh: '示範：12 格面積；周界＝外圍格邊數。內部相鄰邊不計入周界。',
answerSc: '示范：12 格面积；周界＝外围格边数。内部相邻边不计入周界。',
answerEn: 'Model: 12 cm² area; perimeter = outer edge count. Internal neighbours not counted.'
}
],
height_slant: [
{
kind: 'pick_segment',
cols: 9,
rows: 5,
shape: 'para',
base: 4,
height: 3,
ox: 1,
oy: 1,
heightX: 4,
promptZh: '平行四邊形：哪一條是「垂直高」（⊥ 底）？不要選斜邊。',
promptSc: '平行四边形：哪一条是“垂直高”（⊥ 底）？不要选斜边。',
promptEn: 'Parallelogram: which line is the perpendicular height (⊥ base)? Not the slant side.',
options: [
{ id: 'height', zh: '垂直高（與底垂直）', sc: '垂直高（与底垂直）', en: 'Perpendicular height (⊥ base)' },
{ id: 'slant', zh: '斜邊長度', sc: '斜边长度', en: 'Slant side length' },
{ id: 'base', zh: '底邊（可當底，但不是高）', sc: '底边（可当底，但不是高）', en: 'Base (can be the base, but not the height)' }
],
correctId: 'height',
answerZh: '答案：面積用底 × 垂直高。斜邊長度不能代入公式。',
answerSc: '答案：面积用底 × 垂直高。斜边长度不能代入公式。',
answerEn: 'Answer: area = base × perpendicular height. Slant length cannot be used.'
},
{
kind: 'paint_height',
cols: 9,
rows: 5,
shape: 'para',
base: 4,
height: 3,
ox: 1,
oy: 1,
heightX: 4,
promptZh: '在圖上拖出垂直高（從底往上的直條）。不要沿斜邊塗。',
promptSc: '在图上拖出垂直高（从底往上的直条）。不要沿斜边涂。',
promptEn: 'Drag the perpendicular height (upright column from the base). Do not paint along the slant.',
answerZh: '示範：垂直高是與底垂直的格柱；斜邊不是高。',
answerSc: '示范：垂直高是与底垂直的格柱；斜边不是高。',
answerEn: 'Model: height is a column perpendicular to the base; slant is not height.'
},
{
kind: 'pick_segment',
cols: 8,
rows: 5,
shape: 'tri',
base: 4,
height: 3,
ox: 2,
oy: 1,
heightX: 4,
promptZh: '三角形：面積 = 底 × 高 ÷ 2。哪一條是垂直高？',
promptSc: '三角形：面积 = 底 × 高 ÷ 2。哪一条是垂直高？',
promptEn: 'Triangle: area = base × height ÷ 2. Which line is the perpendicular height?',
options: [
{ id: 'height', zh: '垂直高', sc: '垂直高', en: 'Perpendicular height' },
{ id: 'slant', zh: '斜邊', sc: '斜边', en: 'Slant side' },
{ id: 'base', zh: '底邊', sc: '底边', en: 'Base' }
],
correctId: 'height',
answerZh: '答案：高必須與底垂直；記住還要 ÷ 2。',
answerSc: '答案：高必须与底垂直；记住还要 ÷ 2。',
answerEn: 'Answer: height must be perpendicular to the base; remember to ÷ 2.'
},
{
kind: 'pick_segment',
cols: 9,
rows: 5,
shape: 'tri',
variant: 'obtuse',
base: 4,
height: 3,
ox: 1,
oy: 1,
heightX: 7,
promptZh: '鈍角三角形：外高落在底邊延長線上（⊥ 底）。哪一條是垂直高？',
promptSc: '钝角三角形：外高落在底边延长线上（⊥ 底）。哪一条是垂直高？',
promptEn: 'Obtuse triangle: the exterior height meets the extended base at 90°. Which line is the height?',
options: [
{ id: 'slant', zh: '較短斜邊', sc: '较短斜边', en: 'Shorter slant side' },
{ id: 'height', zh: '落在延長線上的垂直外高', sc: '落在延长线上的垂直外高', en: 'Exterior perpendicular height' },
{ id: 'base', zh: '原本的底邊', sc: '原本的底边', en: 'Original base' }
],
correctId: 'height',
answerZh: '答案：鈍角三角形的垂直高可落在圖形外面，仍與底邊延長線垂直！',
answerSc: '答案：钝角三角形的垂直高可落在图形外面，仍与底边延长线垂直！',
answerEn: 'Answer: an obtuse triangle’s height can fall outside on the extended base, still at 90°!'
}
],
mirror_draw: [
{
kind: 'mirror_paint',
cols: 8,
rows: 6,
axis: 'v',
axisAt: 4,
seed: [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 1, y: 3 }],
promptZh: '左半是種子圖。請在右半拖出鏡像格（到軸距離相等）。',
promptSc: '左半是种子图。请在右半拖出镜像格（到轴距离相等）。',
promptEn: 'Left half is the seed. Paint mirror squares on the right (equal distance from the axis).',
answerZh: '示範：每格到對稱軸的距離左右相等。',
answerSc: '示范：每格到对称轴的距离左右相等。',
answerEn: 'Model: each square is the same distance from the axis on both sides.'
},
{
kind: 'mirror_paint',
cols: 8,
rows: 6,
axis: 'v',
axisAt: 4,
seed: [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 2, y: 4 }],
promptZh: '沿垂直軸完成對稱圖。只塗右半的鏡像格。',
promptSc: '沿垂直轴完成对称图。只涂右半的镜像格。',
promptEn: 'Complete symmetry on the vertical axis. Paint mirror squares on the right only.',
answerZh: '示範：對摺後兩邊要完全重合。',
answerSc: '示范：对折后两边要完全重合。',
answerEn: 'Model: both sides must match exactly when folded.'
},
{
kind: 'mirror_paint',
cols: 6,
rows: 8,
axis: 'h',
axisAt: 4,
seed: [{ x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 2 }],
promptZh: '沿水平軸完成對稱：把上半的種子鏡到下半。',
promptSc: '沿水平轴完成对称：把上半的种子镜到下半。',
promptEn: 'Complete symmetry on the horizontal axis: mirror the top seed to the bottom.',
answerZh: '示範：水平軸上下距離相等。',
answerSc: '示范：水平轴上下距离相等。',
answerEn: 'Model: equal distance above and below the horizontal axis.'
}
],
};
function defaultChallenges(mode) {
return (PACKS[mode] || PACKS.conserve_compare).slice();
}
function mount(opts) {
injectCSS();
opts = opts || {};
var root = resolveRoot(opts.root);
if (!root) return null;
var sc = isSC();
function t(zh, sc2, en) {
if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc2, en);
if (window.UnitCommon && UnitCommon.t) return UnitCommon.t(zh, sc2, en);
try { if (localStorage.getItem('lang') === 'en') return (en != null && en !== '') ? en : zh; } catch (e) {}
try { if (localStorage.getItem('lang') === 'sc') return (sc2 != null && sc2 !== '') ? sc2 : zh; } catch (e2) {}
return zh;
}
var mode = opts.mode || 'conserve_compare';
var challenges = opts.challenges || defaultChallenges(mode);
var idx = opts.startIndex != null ? opts.startIndex : 0;
if (idx < 0 || idx >= challenges.length) idx = 0;
var eventKey = opts.eventKey || 'geo-board';
var skillId = opts.skillId || '4S2';
var quizMode = !!opts.quizMode;
var answerValue = opts.answerValue || 'geo_ok';
if (quizMode) {
var one = challenges[idx] || challenges[0];
challenges = one ? [one] : defaultChallenges(mode).slice(0, 1);
idx = 0;
}
var gridSize = 24;
var solved = false;
var streak = 0;
var showingAnswer = false;
var selectedId = null;
var joined = false;
var tool = 'paint';
var cells = {};
var isDrawing = false;
var paintMode = 'add';
var rectStart = null;
var hoverEnd = null;
var activePointer = null;
var hasInteracted = false;
var missOverlay = {};
var extraOverlay = {};
var workWrap = null;
root.classList.add('gb-mount');
if (quizMode) root.classList.add('is-quiz');
root.setAttribute('data-ad-interactive', 'geo-board');
root.setAttribute('data-cpa-skill', skillId);
root.setAttribute('data-geo-mode', mode);
root.setAttribute('data-gb-quiz', quizMode ? '1' : '0');
root.setAttribute('data-gb-wave', (mode === 'height_slant' || mode === 'mirror_draw') ? '2' : '1');
if (opts.testId) {
root.setAttribute('data-testid', opts.testId);
} else if (!root.getAttribute('data-testid')) {
root.setAttribute('data-testid', 'geo-board');
}
function titleForMode() {
if (mode === 'cut_discard') return t('✂️ 挑戰：丟掉一塊會怎樣？', '✂️ 挑战：丢掉一块会怎样？', '✂️ Challenge: what happens if you discard a piece?');
if (mode === 'peri_internal') return t('📏 挑戰：內部邊與周界', '📏 挑战：内部边与周界', '📏 Challenge: internal edges and perimeter');
if (mode === 'height_slant') return t('📐 挑戰：垂直高不是斜邊', '📐 挑战：垂直高不是斜边', '📐 Challenge: height is not the slant side');
if (mode === 'mirror_draw') return t('挑戰：畫出鏡像對稱', '挑战：画出镜像对称', 'Challenge: draw the mirror image');
return t('🧩 挑戰：面積守恆拼砌', '🧩 挑战：面积守恒拼砌', '🧩 Challenge: area-conserving tiling');
}
function capForMode() {
if (mode === 'cut_discard') {
return t('分割／拼回通常不改面積；只有丟掉一塊才會變。比例：1 格 = 1 cm。', '分割／拼回通常不改面积；只有丢掉一块才会变。比例：1 格 = 1 cm。', 'Cutting and rejoining usually keeps area; only discarding a piece changes it. Scale: 1 square = 1 cm.');
}
if (mode === 'peri_internal') {
return t('面積＝鋪滿格數；周界只計外圍，內部相貼邊要扣。1 格 = 1 cm。', '面积＝铺满格数；周界只计外围，内部相贴边要扣。1 格 = 1 cm。', 'Area = number of squares covered; perimeter counts only the outside — deduct internal joined edges. 1 square = 1 cm.');
}
if (mode === 'height_slant') {
return t('面積公式要用垂直高（⊥ 底）。斜邊長度不能代入。1 格 = 1 cm。', '面积公式要用垂直高（⊥ 底）。斜边长度不能代入。1 格 = 1 cm。', 'Area uses perpendicular height (⊥ base). Slant length cannot be used. 1 square = 1 cm.');
}
if (mode === 'mirror_draw') {
return t('沿對稱軸對摺兩邊要重合：每格到軸的距離左右（或上下）相等。', '沿对称轴对折两边要重合：每格到轴的距离左右（或上下）相等。', 'Fold along the axis of symmetry — both sides must match: each square is the same distance from the axis left/right (or up/down).');
}
return t('原圖格數＝拼砌後格數（不重疊、不丟掉）。可拖曳塗格或拖出長方形。1 格 = 1 cm。', '原图格数＝拼砌后格数（不重叠、不丢掉）。可拖曳涂格或拖出长方形。1 格 = 1 cm。', 'Original square count = tiled count (no overlap, nothing discarded). Drag to paint or drag out a rectangle. 1 square = 1 cm.');
}
function scaleLabel() {
if (mode === 'mirror_draw') return t('對稱軸兩側格距相等', '对称轴两侧格距相等', 'Equal distance across the axis');
return t('比例：1 格 = 1 cm（面積 1 平方厘米）', '比例：1 格 = 1 cm（面积 1 平方厘米）', 'Scale: 1 square = 1 cm (area 1 cm²)');
}
root.innerHTML =
'<div class="gb-title" data-gb="title">' + titleForMode() + '</div>' +
'<div class="gb-cap" data-gb="cap">' + capForMode() + '</div>' +
'<div class="gb-qmeta">' +
'<span class="gb-qnum" data-gb="qnum"></span>' +
'<span class="gb-streak" data-gb="streak"></span>' +
'<span class="gb-scale" data-testid="gb-scale-label">' +
'<span class="gb-scale-swatch" aria-hidden="true"></span>' +
'<span data-gb="scaleTxt">' + scaleLabel() + '</span>' +
'</span>' +
'</div>' +
'<div class="gb-prompt" data-gb="prompt"></div>' +
'<div class="gb-tools" data-gb="tools"></div>' +
'<div class="gb-panels" data-gb="panels"></div>' +
'<div class="gb-result" data-gb="result"></div>' +
'<div class="gb-feedback" data-gb="feedback" aria-live="polite"></div>' +
'<div class="gb-answer" data-gb="answer"></div>' +
'<div class="gb-actions">' +
'<button type="button" class="btn-secondary" data-gb="clear">' + t('清除重畫', '清除重画', 'Clear and redraw') + '</button>' +
'<button type="button" class="btn-primary" data-gb="check">' + t('檢查答案', '检查答案', 'Check answer') + '</button>' +
'<button type="button" class="btn-secondary" data-gb="reveal">' + t('看示範答案', '看示范答案', 'Show sample answer') + '</button>' +
'<button type="button" class="btn-primary" data-gb="next" hidden>' + t('下一題', '下一题', 'Next question') + '</button>' +
'</div>';
var qnumEl = root.querySelector('[data-gb="qnum"]');
var streakEl = root.querySelector('[data-gb="streak"]');
var promptEl = root.querySelector('[data-gb="prompt"]');
var toolsEl = root.querySelector('[data-gb="tools"]');
var panelsEl = root.querySelector('[data-gb="panels"]');
var resultEl = root.querySelector('[data-gb="result"]');
var feedbackEl = root.querySelector('[data-gb="feedback"]');
var answerEl = root.querySelector('[data-gb="answer"]');
var nextBtn = root.querySelector('[data-gb="next"]');
var checkBtn = root.querySelector('[data-gb="check"]');
var clearBtn = root.querySelector('[data-gb="clear"]');
var revealBtn = root.querySelector('[data-gb="reveal"]');
var workCanvas = null;
var workCtx = null;
var leftCanvas = null;
var leftCtx = null;
var workCols = 8;
var workRows = 6;
function current() { return challenges[idx] || challenges[0]; }
function shapeMaps(ch) {
if (ch.shape === 'tri') {
var shape = {};
var b = ch.base || 4, h = ch.height || 3, ox = ch.ox || 2, oy = ch.oy || 1;
for (var r = 0; r < h; r++) {
var w = Math.max(1, Math.round(b * (r + 1) / h));
for (var c = 0; c < w; c++) {
shape[cellKey(ox + c, oy + r)] = { x: ox + c, y: oy + r };
}
}
var heightCells = verticalCells(ch.heightX != null ? ch.heightX : ox, oy, h);
var slant = {};
for (var r2 = 0; r2 < h; r2++) {
var w2 = Math.max(1, Math.round(b * (r2 + 1) / h));
var sx = ox + w2 - 1;
slant[cellKey(sx, oy + r2)] = { x: sx, y: oy + r2 };
}
var baseCells = {};
for (var c2 = 0; c2 < b; c2++) baseCells[cellKey(ox + c2, oy + h - 1)] = { x: ox + c2, y: oy + h - 1 };
return { shape: shape, heightCells: heightCells, slantCells: slant, baseCells: baseCells };
}
var shapeP = paraShapeCells(ch.base || 4, ch.height || 3, ch.ox || 1, ch.oy || 1);
var hx = ch.heightX != null ? ch.heightX : (ch.ox || 1) + (ch.base || 4);
var heightCellsP = verticalCells(hx, ch.oy || 1, ch.height || 3);
var slantP = slantEdgeCells(ch.base || 4, ch.height || 3, ch.ox || 1, ch.oy || 1);
var baseP = {};
var oyB = (ch.oy || 1) + (ch.height || 3) - 1;
var x0b = (ch.ox || 1);
for (var cb = 0; cb < (ch.base || 4); cb++) baseP[cellKey(x0b + cb, oyB)] = { x: x0b + cb, y: oyB };
return { shape: shapeP, heightCells: heightCellsP, slantCells: slantP, baseCells: baseP };
}
function seedMap(ch) {
return cellsFromList(ch.seed || []);
}
function expectMirror(ch) {
return mirrorMap(seedMap(ch), ch.axis || 'v', ch.axisAt != null ? ch.axisAt : 4);
}
function setFeedback(text, color) {
feedbackEl.textContent = text || '';
feedbackEl.style.color = color || '#1565c0';
}
function drawGrid(ctx, cw, ch, gs) {
ctx.strokeStyle = '#e0e0e0';
ctx.lineWidth = 1;
for (var x = 0; x <= cw; x += gs) {
ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke();
}
for (var y = 0; y <= ch; y += gs) {
ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke();
}
if (mode !== 'mirror_draw') {
ctx.fillStyle = 'rgba(13,71,161,.88)';
ctx.font = 'bold 11px sans-serif';
ctx.fillText(t('1格=1cm', '1格=1cm', '1 cell = 1 cm'), 6, 14);
}
}
function drawCellsOn(ctx, src, fill, stroke, gs, highlightInternal) {
var m = measureShape(src);
for (var key in src) {
if (!Object.prototype.hasOwnProperty.call(src, key)) continue;
var c = src[key];
ctx.fillStyle = fill;
ctx.fillRect(c.x * gs, c.y * gs, gs, gs);
ctx.strokeStyle = stroke;
ctx.lineWidth = 1;
ctx.strokeRect(c.x * gs, c.y * gs, gs, gs);
}
if (highlightInternal && m.count) {
function filled(x, y) { return !!src[cellKey(x, y)]; }
ctx.strokeStyle = '#e65100';
ctx.lineWidth = 3;
Object.keys(src).forEach(function (k) {
var p = src[k];
if (filled(p.x + 1, p.y)) {
var x = (p.x + 1) * gs;
ctx.beginPath();
ctx.moveTo(x, p.y * gs + 2);
ctx.lineTo(x, (p.y + 1) * gs - 2);
ctx.stroke();
}
if (filled(p.x, p.y + 1)) {
var y = (p.y + 1) * gs;
ctx.beginPath();
ctx.moveTo(p.x * gs + 2, y);
ctx.lineTo((p.x + 1) * gs - 2, y);
ctx.stroke();
}
});
}
}
function dismissCoach() {
hasInteracted = true;
if (workWrap) {
workWrap.classList.add('has-drawn');
var coach = workWrap.querySelector('[data-gb-coach]');
if (coach) coach.classList.add('hidden');
}
}
function clearOverlays() {
missOverlay = {};
extraOverlay = {};
}
function makeCanvas(maxW, cols, rows, locked) {
var wrap = document.createElement('div');
wrap.className = 'gb-canvas-wrap' + (locked ? '' : ' is-editable');
var canvas = document.createElement('canvas');
canvas.className = 'gb-canvas' + (locked ? ' is-locked' : '');
canvas.width = cols * gridSize;
canvas.height = rows * gridSize;
canvas.style.maxWidth = maxW + 'px';
canvas.setAttribute('aria-label', locked
? t('原圖（不可畫）', '原图（不可画）', 'Original (cannot draw)')
: t('可拖曳塗格的畫板', '可拖曳涂格的画板', 'Grid you can drag to paint'));
wrap.appendChild(canvas);
if (!locked) {
var coach = document.createElement('div');
coach.className = 'gb-coach' + (hasInteracted ? ' hidden' : '');
coach.setAttribute('data-gb-coach', '1');
coach.innerHTML = '<span class="gb-coach-hand" aria-hidden="true">👆</span>' +
'<span>' + t('試拖一格', '试拖一格', 'Try dragging a square') + '</span>';
wrap.appendChild(coach);
if (hasInteracted) wrap.classList.add('has-drawn');
}
return { wrap: wrap, canvas: canvas, ctx: canvas.getContext('2d'), cols: cols, rows: rows };
}
function clientToCell(canvas, cols, rows, clientX, clientY) {
var rect = canvas.getBoundingClientRect();
if (rect.width < 1 || rect.height < 1) return null;
var scaleX = canvas.width / rect.width;
var scaleY = canvas.height / rect.height;
var x = Math.floor(((clientX - rect.left) * scaleX) / gridSize);
var y = Math.floor(((clientY - rect.top) * scaleY) / gridSize);
if (x < 0 || y < 0 || x >= cols || y >= rows) return null;
return { x: x, y: y };
}
function bindPaint(canvas, cols, rows, getCells, setCells, canEdit) {
function beginAt(clientX, clientY, pointerId) {
if (!canEdit() || solved || showingAnswer) return;
var cell = clientToCell(canvas, cols, rows, clientX, clientY);
if (!cell) return;
dismissCoach();
clearOverlays();
isDrawing = true;
activePointer = pointerId;
var map = getCells();
if (tool === 'rect') {
rectStart = cell;
hoverEnd = cell;
redraw();
return;
}
var key = cellKey(cell.x, cell.y);
paintMode = map[key] ? 'erase' : 'add';
if (paintMode === 'erase') delete map[key];
else map[key] = { x: cell.x, y: cell.y };
setCells(map);
redraw();
updateResult();
}
function moveAt(clientX, clientY) {
if (!isDrawing || !canEdit() || solved || showingAnswer) return;
var cell = clientToCell(canvas, cols, rows, clientX, clientY);
if (!cell) return;
if (tool === 'rect') {
hoverEnd = cell;
redraw();
return;
}
var map = getCells();
var key = cellKey(cell.x, cell.y);
if (paintMode === 'erase') {
if (map[key]) delete map[key];
} else if (!map[key]) {
map[key] = { x: cell.x, y: cell.y };
}
setCells(map);
redraw();
updateResult();
}
function endAt() {
if (!isDrawing) return;
if (tool === 'rect' && rectStart && hoverEnd && canEdit() && !solved && !showingAnswer) {
var map = getCells();
var x0 = Math.min(rectStart.x, hoverEnd.x);
var y0 = Math.min(rectStart.y, hoverEnd.y);
var x1 = Math.max(rectStart.x, hoverEnd.x);
var y1 = Math.max(rectStart.y, hoverEnd.y);
for (var y = y0; y <= y1; y++) {
for (var x = x0; x <= x1; x++) {
map[cellKey(x, y)] = { x: x, y: y };
}
}
setCells(map);
}
isDrawing = false;
activePointer = null;
rectStart = null;
hoverEnd = null;
redraw();
updateResult();
}
canvas.addEventListener('pointerdown', function (e) {
if (e.button != null && e.button !== 0) return;
e.preventDefault();
try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
beginAt(e.clientX, e.clientY, e.pointerId);
});
canvas.addEventListener('pointermove', function (e) {
if (!isDrawing) return;
if (activePointer != null && e.pointerId !== activePointer) return;
e.preventDefault();
moveAt(e.clientX, e.clientY);
});
function pointerEnd(e) {
if (activePointer != null && e.pointerId !== activePointer) return;
endAt();
try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
}
canvas.addEventListener('pointerup', pointerEnd);
canvas.addEventListener('pointercancel', pointerEnd);
canvas.addEventListener('lostpointercapture', function () { endAt(); });
}
function scenarioCells(ch, optId) {
var base = rectCells(0, 0, ch.cols || 4, ch.rows || 3);
if (optId === 'discard') {
delete base[cellKey(ch.cols - 1, ch.rows - 1)];
delete base[cellKey(ch.cols - 2, ch.rows - 1)];
delete base[cellKey(ch.cols - 1, ch.rows - 2)];
return base;
}
if (optId === 'halves' || optId === 'diag') {
return base; // same area; visual split drawn separately
}
if (optId === 'rejoin') {
return lShapeCells(ch.area, 6, 5);
}
return base;
}
function buildTools() {
toolsEl.innerHTML = '';
var ch = current();
if (ch.kind === 'scenario' || ch.kind === 'choice' || ch.kind === 'pick_segment') {
(ch.options || []).forEach(function (opt) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'gb-tool is-pick' + (selectedId === opt.id ? ' is-on' : '');
btn.textContent = t(opt.zh, opt.sc, opt.en);
btn.setAttribute('data-opt', opt.id);
btn.setAttribute('aria-pressed', selectedId === opt.id ? 'true' : 'false');
btn.onclick = function () {
if (solved) return;
sfx('click', 'light');
selectedId = opt.id;
showingAnswer = false;
answerEl.classList.remove('show');
dismissCoach();
buildTools();
if (ch.kind === 'scenario') {
cells = scenarioCells(ch, opt.id);
}
if (ch.kind === 'choice' || ch.kind === 'join_demo') {
}
redraw();
updateResult();
setFeedback(t('已選：', '已选：', 'Selected: ') + t(opt.zh, opt.sc, opt.en) + t('。按「檢查答案」。', '。按“检查答案”。', '. Tap “Check answer”.'), '#1565c0');
fire(root, eventKey, { action: 'pick', id: opt.id, mode: mode });
};
toolsEl.appendChild(btn);
});
return;
}
if (ch.kind === 'join_demo') {
var sep = document.createElement('button');
sep.type = 'button';
sep.className = 'gb-tool' + (!joined ? ' is-on' : '');
sep.textContent = t('兩塊分開', '两块分开', 'Two pieces apart');
sep.onclick = function () {
if (solved) return;
joined = false;
showingAnswer = false;
buildTools();
redraw();
updateResult();
};
var join = document.createElement('button');
join.type = 'button';
join.className = 'gb-tool' + (joined ? ' is-on' : '');
join.textContent = t('左右相貼', '左右相贴', 'Join left and right');
join.onclick = function () {
if (solved) return;
joined = true;
showingAnswer = false;
buildTools();
redraw();
updateResult();
};
toolsEl.appendChild(sep);
toolsEl.appendChild(join);
[
{ id: 'both_up', zh: '面積和周界都變大', sc: '面积和周界都变大', en: 'Both area and perimeter increase' },
{ id: 'area_same_peri_down', zh: '面積不變；周界要扣', sc: '面积不变；周界要扣', en: 'Area unchanged; perimeter deducts internal edges' },
{ id: 'both_same', zh: '兩者都不變', sc: '两者都不变', en: 'Neither changes' },
{ id: 'area_only', zh: '只影響面積', sc: '只影响面积', en: 'Only area is affected' }
].forEach(function (opt) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'gb-tool is-pick' + (selectedId === opt.id ? ' is-on' : '');
btn.textContent = t(opt.zh, opt.sc, opt.en);
btn.setAttribute('aria-pressed', selectedId === opt.id ? 'true' : 'false');
btn.onclick = function () {
if (solved) return;
selectedId = opt.id;
buildTools();
setFeedback(t('已選。按「檢查答案」。', '已选。按“检查答案”。', 'Selected. Tap “Check answer”.'), '#1565c0');
};
toolsEl.appendChild(btn);
});
return;
}
[
{ id: 'paint', zh: '拖曳／點格', sc: '拖曳／点格', en: 'Drag / tap squares' },
{ id: 'rect', zh: '拖出長方形', sc: '拖出长方形', en: 'Drag out a rectangle' }
].forEach(function (opt) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'gb-tool' + (tool === opt.id ? ' is-on' : '');
btn.textContent = t(opt.zh, opt.sc, opt.en);
btn.setAttribute('aria-pressed', tool === opt.id ? 'true' : 'false');
btn.onclick = function () {
tool = opt.id;
buildTools();
};
toolsEl.appendChild(btn);
});
if (ch.kind === 'erase_practice') {
var tip = document.createElement('span');
tip.style.cssText = 'font-size:.82rem;font-weight:800;color:#6b5b4f;align-self:center';
tip.textContent = t('提示：點／拖已填格可擦掉', '提示：点／拖已填格可擦掉', 'Tip: tap/drag filled squares to erase');
toolsEl.appendChild(tip);
}
}
function buildPanels() {
panelsEl.innerHTML = '';
workCanvas = null;
workCtx = null;
workWrap = null;
leftCanvas = null;
leftCtx = null;
var ch = current();
if (mode === 'conserve_compare' || ch.kind === 'paint_l') {
var left = document.createElement('div');
left.className = 'gb-panel';
left.innerHTML = '<div class="gb-panel-label">' + t('原圖（鎖定）', '原图（锁定）', 'Original (locked)') + '</div>';
var lc = makeCanvas(180, ch.cols || 6, ch.rows || 5, true);
left.appendChild(lc.wrap);
leftCanvas = lc.canvas;
leftCtx = lc.ctx;
panelsEl.appendChild(left);
var right = document.createElement('div');
right.className = 'gb-panel is-editable';
right.style.maxWidth = '260px';
right.innerHTML = '<div class="gb-panel-label">' + t('拼砌後 · 可拖這裡', '拼砌后 · 可拖这里', 'After tiling · drag here') + '</div>';
var rc = makeCanvas(240, ch.cols || 6, ch.rows || 5, false);
right.appendChild(rc.wrap);
workCanvas = rc.canvas;
workCtx = rc.ctx;
workWrap = rc.wrap;
workCols = rc.cols;
workRows = rc.rows;
panelsEl.appendChild(right);
bindPaint(workCanvas, workCols, workRows,
function () { return cells; },
function (m) { cells = m; },
function () { return !solved && !showingAnswer; });
return;
}
if (mode === 'cut_discard' && (ch.kind === 'scenario' || ch.kind === 'erase_practice')) {
var panel = document.createElement('div');
panel.className = 'gb-panel' + (ch.kind === 'erase_practice' ? ' is-editable' : '');
panel.style.maxWidth = '320px';
panel.style.flexBasis = '280px';
panel.innerHTML = '<div class="gb-panel-label">' +
(ch.kind === 'erase_practice'
? t('可拖／點 · 擦掉要丟掉的格', '可拖／点 · 擦掉要丢掉的格', 'Drag/tap · erase squares to discard')
: t('預覽圖形', '预览图形', 'Preview shape')) + '</div>';
var cols = ch.kind === 'scenario' && selectedId === 'rejoin' ? 6 : (ch.cols || 4);
var rows = ch.kind === 'scenario' && selectedId === 'rejoin' ? 5 : (ch.rows || 3);
if (ch.kind === 'erase_practice') {
cols = Math.max(ch.cols || 4, 6);
rows = Math.max(ch.rows || 3, 4);
}
var c = makeCanvas(300, cols, rows, ch.kind === 'scenario');
panel.appendChild(c.wrap);
workCanvas = c.canvas;
workCtx = c.ctx;
workWrap = c.wrap;
workCols = c.cols;
workRows = c.rows;
panelsEl.appendChild(panel);
if (ch.kind === 'erase_practice') {
bindPaint(workCanvas, workCols, workRows,
function () { return cells; },
function (m) { cells = m; },
function () { return !solved && !showingAnswer; });
}
return;
}
if (ch.kind === 'paint_height' || ch.kind === 'mirror_paint' || ch.kind === 'pick_segment') {
var pW2 = document.createElement('div');
pW2.className = 'gb-panel is-editable';
pW2.style.maxWidth = '360px';
pW2.style.flexBasis = '320px';
pW2.innerHTML = '<div class="gb-panel-label">' +
(ch.kind === 'mirror_paint'
? t('可拖這裡 · 塗鏡像格', '可拖这里 · 涂镜像格', 'Drag here · paint mirror squares')
: (ch.kind === 'paint_height'
? t('可拖這裡 · 塗垂直高', '可拖这里 · 涂垂直高', 'Drag here · paint perpendicular height')
: t('看圖選垂直高', '看图选垂直高', 'Pick the perpendicular height from the picture'))) +
'</div>';
var cW2 = makeCanvas(340, ch.cols || 8, ch.rows || 6, ch.kind === 'pick_segment');
pW2.appendChild(cW2.wrap);
workCanvas = cW2.canvas;
workCtx = cW2.ctx;
workWrap = cW2.wrap;
workCols = cW2.cols;
workRows = cW2.rows;
panelsEl.appendChild(pW2);
if (ch.kind === 'paint_height' || ch.kind === 'mirror_paint') {
bindPaint(workCanvas, workCols, workRows,
function () { return cells; },
function (m) { cells = m; },
function () { return !solved && !showingAnswer; });
}
return;
}
var p = document.createElement('div');
var cols2 = ch.cols || 8;
var rows2 = ch.rows || 5;
// paint_join accepts any N-cell shape; fixed rect ghost would mislead.
var editable = ch.kind === 'paint_join';
p.className = 'gb-panel' + (editable ? ' is-editable' : '');
p.style.maxWidth = '340px';
p.style.flexBasis = '300px';
p.innerHTML = '<div class="gb-panel-label">' +
(editable ? t('可拖這裡 · 畫出圖形', '可拖这里 · 画出图形', 'Drag here · draw the shape') : t('方格畫板', '方格画板', 'Square grid board')) +
'</div>';
var c2 = makeCanvas(320, cols2, rows2, !editable);
p.appendChild(c2.wrap);
workCanvas = c2.canvas;
workCtx = c2.ctx;
workWrap = c2.wrap;
workCols = c2.cols;
workRows = c2.rows;
panelsEl.appendChild(p);
if (editable) {
bindPaint(workCanvas, workCols, workRows,
function () { return cells; },
function (m) { cells = m; },
function () { return !solved && !showingAnswer; });
}
}
function joinedCells(ch) {
var a = ch.a;
var b = ch.b;
var bx = b.x;
var by = b.y;
if (joined) {
bx = a.x + a.w + (ch.joinDx || 0);
by = a.y;
}
var out = rectCells(a.x, a.y, a.w, a.h);
var bCells = rectCells(bx, by, b.w, b.h);
Object.keys(bCells).forEach(function (k) { out[k] = bCells[k]; });
return out;
}
function separatePeri(ch) {
var a = measureShape(rectCells(0, 0, ch.a.w, ch.a.h));
var b = measureShape(rectCells(0, 0, ch.b.w, ch.b.h));
return a.peri + b.peri;
}
function redraw() {
var ch = current();
if (leftCtx && leftCanvas) {
leftCtx.clearRect(0, 0, leftCanvas.width, leftCanvas.height);
drawGrid(leftCtx, leftCanvas.width, leftCanvas.height, gridSize);
var origin = rectCells(0, 0, Math.min(ch.cols || 4, Math.ceil(Math.sqrt(ch.area))), Math.ceil(ch.area / Math.min(ch.cols || 4, Math.ceil(Math.sqrt(ch.area)))));
var ow = 1;
for (var wtry = Math.min(ch.cols || 6, ch.area); wtry >= 1; wtry--) {
if (ch.area % wtry === 0 && ch.area / wtry <= (ch.rows || 5)) { ow = wtry; break; }
}
var oh = ch.area / ow;
origin = rectCells(0, 0, ow, oh);
drawCellsOn(leftCtx, origin, 'rgba(100,149,237,.4)', '#4682b4', gridSize, false);
}
if (!workCtx || !workCanvas) return;
workCtx.clearRect(0, 0, workCanvas.width, workCanvas.height);
drawGrid(workCtx, workCanvas.width, workCanvas.height, gridSize);
var src = cells;
var fill = (solved || showingAnswer) ? 'rgba(76,175,80,.40)' : 'rgba(100,149,237,.35)';
var stroke = (solved || showingAnswer) ? '#2e7d32' : '#4682b4';
if (ch.kind === 'pick_segment' || ch.kind === 'paint_height' || ch.kind === 'mirror_paint') {
var maps = (ch.kind === 'mirror_paint') ? null : shapeMaps(ch);
if (ch.kind === 'mirror_paint') {
var seed = seedMap(ch);
drawCellsOn(workCtx, seed, 'rgba(100,149,237,.45)', '#1565c0', gridSize, false);
workCtx.strokeStyle = '#e65100';
workCtx.lineWidth = 3;
workCtx.setLineDash([6, 4]);
if ((ch.axis || 'v') === 'v') {
var ax = (ch.axisAt != null ? ch.axisAt : 4) * gridSize;
workCtx.beginPath(); workCtx.moveTo(ax, 0); workCtx.lineTo(ax, workCanvas.height); workCtx.stroke();
} else {
var ay = (ch.axisAt != null ? ch.axisAt : 4) * gridSize;
workCtx.beginPath(); workCtx.moveTo(0, ay); workCtx.lineTo(workCanvas.width, ay); workCtx.stroke();
}
workCtx.setLineDash([]);
var expect = expectMirror(ch);
if (showingAnswer) {
drawCellsOn(workCtx, expect, 'rgba(76,175,80,.40)', '#2e7d32', gridSize, false);
} else {
drawCellsOn(workCtx, cells, fill, stroke, gridSize, false);
Object.keys(extraOverlay).forEach(function (ek) {
var ec = extraOverlay[ek];
workCtx.fillStyle = 'rgba(229,57,53,.35)';
workCtx.strokeStyle = '#c62828';
workCtx.lineWidth = 2;
workCtx.fillRect(ec.x * gridSize, ec.y * gridSize, gridSize, gridSize);
workCtx.strokeRect(ec.x * gridSize + 1, ec.y * gridSize + 1, gridSize - 2, gridSize - 2);
});
Object.keys(missOverlay).forEach(function (mk) {
var mc = missOverlay[mk];
workCtx.strokeStyle = '#ef6c00';
workCtx.lineWidth = 2;
workCtx.setLineDash([3, 2]);
workCtx.strokeRect(mc.x * gridSize + 2, mc.y * gridSize + 2, gridSize - 4, gridSize - 4);
workCtx.setLineDash([]);
});
}
} else {
var hiSeg = null;
if (ch.kind === 'pick_segment') {
hiSeg = showingAnswer ? 'height' : selectedId;
} else if (showingAnswer || solved) {
hiSeg = 'height';
}
drawHonestAreaShape(workCtx, ch, gridSize, {
drawBase: true,
drawSlant: true,
drawHeight: ch.kind === 'pick_segment' || showingAnswer || solved,
highlight: (hiSeg === 'height' || hiSeg === 'slant' || hiSeg === 'base') ? hiSeg : null
});
if (ch.kind !== 'pick_segment') {
if (!solved && !showingAnswer) {
Object.keys(maps.heightCells).forEach(function (hk) {
if (cells[hk]) return;
var hc = maps.heightCells[hk];
workCtx.fillStyle = 'rgba(76,175,80,.12)';
workCtx.strokeStyle = 'rgba(46,125,50,.4)';
workCtx.lineWidth = 1;
workCtx.setLineDash([4, 3]);
workCtx.strokeRect(hc.x * gridSize + 1, hc.y * gridSize + 1, gridSize - 2, gridSize - 2);
workCtx.setLineDash([]);
});
}
var paintSrc = showingAnswer ? maps.heightCells : cells;
drawCellsOn(workCtx, paintSrc, fill, stroke, gridSize, false);
Object.keys(extraOverlay).forEach(function (ek) {
var ec = extraOverlay[ek];
workCtx.fillStyle = 'rgba(229,57,53,.35)';
workCtx.strokeStyle = '#c62828';
workCtx.lineWidth = 2;
workCtx.fillRect(ec.x * gridSize, ec.y * gridSize, gridSize, gridSize);
workCtx.strokeRect(ec.x * gridSize + 1, ec.y * gridSize + 1, gridSize - 2, gridSize - 2);
});
Object.keys(missOverlay).forEach(function (mk) {
var mc = missOverlay[mk];
workCtx.strokeStyle = '#ef6c00';
workCtx.lineWidth = 2;
workCtx.setLineDash([3, 2]);
workCtx.strokeRect(mc.x * gridSize + 2, mc.y * gridSize + 2, gridSize - 4, gridSize - 4);
workCtx.setLineDash([]);
});
}
}
return;
}
if (ch.kind === 'scenario') {
src = selectedId ? scenarioCells(ch, selectedId) : rectCells(0, 0, ch.cols || 4, ch.rows || 3);
drawCellsOn(workCtx, src, fill, stroke, gridSize, false);
if (selectedId === 'halves' || selectedId === 'diag') {
workCtx.strokeStyle = '#e53935';
workCtx.lineWidth = 3;
if (selectedId === 'halves') {
var mid = (ch.cols / 2) * gridSize;
workCtx.beginPath();
workCtx.moveTo(mid, 0);
workCtx.lineTo(mid, (ch.rows || 3) * gridSize);
workCtx.stroke();
} else {
workCtx.beginPath();
workCtx.moveTo(0, 0);
workCtx.lineTo((ch.cols || 4) * gridSize, (ch.rows || 3) * gridSize);
workCtx.stroke();
}
}
if (tool === 'rect' && rectStart && hoverEnd) {
}
return;
}
if (ch.kind === 'join_demo' || ch.kind === 'choice') {
src = joinedCells(ch);
drawCellsOn(workCtx, src, fill, stroke, gridSize, joined);
return;
}
if (showingAnswer && (ch.kind === 'paint_l' || ch.kind === 'paint_join')) {
src = ch.kind === 'paint_l'
? lShapeCells(ch.area, workCols, workRows)
: rectCells(0, 0, Math.min(4, workCols), Math.ceil(ch.expectCount / Math.min(4, workCols)));
if (ch.kind === 'paint_join') {
src = {};
var n = 0;
for (var y = 0; y < workRows && n < ch.expectCount; y++) {
for (var x = 0; x < workCols && n < ch.expectCount; x++) {
src[cellKey(x, y)] = { x: x, y: y };
n++;
}
}
}
drawCellsOn(workCtx, src, 'rgba(76,175,80,.40)', '#2e7d32', gridSize, ch.kind === 'paint_join');
return;
}
if (showingAnswer && ch.kind === 'erase_practice') {
src = rectCells(0, 0, ch.cols || 4, ch.rows || 3);
var keys = Object.keys(src);
for (var i = 0; i < (ch.discard || 3) && keys.length; i++) {
delete src[keys[keys.length - 1 - i]];
}
drawCellsOn(workCtx, src, 'rgba(76,175,80,.40)', '#2e7d32', gridSize, false);
return;
}
if (!solved && !showingAnswer && ch.kind === 'paint_l') {
var ghost = lShapeCells(ch.area, workCols, workRows);
Object.keys(ghost).forEach(function (gk) {
if (cells[gk]) return;
var gc = ghost[gk];
workCtx.fillStyle = 'rgba(255,183,77,.14)';
workCtx.strokeStyle = 'rgba(230,120,20,.45)';
workCtx.lineWidth = 1;
workCtx.setLineDash([4, 3]);
workCtx.fillRect(gc.x * gridSize, gc.y * gridSize, gridSize, gridSize);
workCtx.strokeRect(gc.x * gridSize + 1, gc.y * gridSize + 1, gridSize - 2, gridSize - 2);
workCtx.setLineDash([]);
});
}
drawCellsOn(workCtx, cells, fill, stroke, gridSize, mode === 'peri_internal' && ch.kind === 'paint_join');
Object.keys(extraOverlay).forEach(function (ek) {
var ec = extraOverlay[ek];
workCtx.fillStyle = 'rgba(229,57,53,.35)';
workCtx.strokeStyle = '#c62828';
workCtx.lineWidth = 2;
workCtx.fillRect(ec.x * gridSize, ec.y * gridSize, gridSize, gridSize);
workCtx.strokeRect(ec.x * gridSize + 1, ec.y * gridSize + 1, gridSize - 2, gridSize - 2);
});
Object.keys(missOverlay).forEach(function (mk) {
var mc = missOverlay[mk];
workCtx.strokeStyle = '#ef6c00';
workCtx.lineWidth = 2;
workCtx.setLineDash([3, 2]);
workCtx.strokeRect(mc.x * gridSize + 2, mc.y * gridSize + 2, gridSize - 4, gridSize - 4);
workCtx.setLineDash([]);
});
if (tool === 'rect' && rectStart && hoverEnd && !solved && !showingAnswer) {
var x0 = Math.min(rectStart.x, hoverEnd.x);
var y0 = Math.min(rectStart.y, hoverEnd.y);
var x1 = Math.max(rectStart.x, hoverEnd.x);
var y1 = Math.max(rectStart.y, hoverEnd.y);
workCtx.fillStyle = 'rgba(255,193,7,.28)';
workCtx.strokeStyle = '#f9a825';
workCtx.lineWidth = 2;
workCtx.fillRect(x0 * gridSize, y0 * gridSize, (x1 - x0 + 1) * gridSize, (y1 - y0 + 1) * gridSize);
workCtx.strokeRect(x0 * gridSize + 1, y0 * gridSize + 1, (x1 - x0 + 1) * gridSize - 2, (y1 - y0 + 1) * gridSize - 2);
}
}
function updateResult() {
var ch = current();
if (ch.kind === 'pick_segment') {
resultEl.textContent = selectedId
? t('已選。想清楚：高要與底垂直。', '已选。想清楚：高要与底垂直。', 'Selected. Remember: height must be perpendicular to the base.')
: t('點選：垂直高／斜邊／底邊', '点选：垂直高／斜边／底边', 'Tap: perpendicular height / slant side / base');
return;
}
if (ch.kind === 'paint_height') {
var mapsR = shapeMaps(ch);
var hit = 0, slantHit = 0;
Object.keys(cells).forEach(function (k) {
if (mapsR.heightCells[k]) hit++;
if (mapsR.slantCells[k] && !mapsR.heightCells[k]) slantHit++;
});
var need = Object.keys(mapsR.heightCells).length - hit;
var dHtml = need > 0
? ('<div class="gb-delta need">' + t('垂直高還差 ', '垂直高还差 ', 'Perpendicular height still needs ') + need + t(' 格', ' 格', ' parts') + '</div>')
: ('<div class="gb-delta ok">' + t('垂直高格數齊了', '垂直高格数齐了', 'Perpendicular height squares complete') + '</div>');
if (slantHit > 0) dHtml += '<div class="gb-delta over">' + t('碰到了斜邊 ', '碰到了斜边 ', 'Hit slant side ') + slantHit + t(' 格（不是高）', ' 格（不是高）', ' squares (not height)') + '</div>';
resultEl.innerHTML = t('已塗 ', '已涂 ', 'Shaded ') + Object.keys(cells).length + t(' 格', ' 格', ' parts') + dHtml;
return;
}
if (ch.kind === 'mirror_paint') {
var exp = expectMirror(ch);
var okN = 0, extraN = 0;
Object.keys(cells).forEach(function (k) {
if (exp[k]) okN++; else extraN++;
});
var missN = Object.keys(exp).length - okN;
var md = '';
if (Object.keys(cells).length === 0) md = '<div class="gb-delta need">' + t('先在軸的另一側拖一格', '先在轴的另一侧拖一格', 'Drag one square on the other side of the axis first') + '</div>';
else if (missN > 0) md = '<div class="gb-delta need">' + t('還差 ', '还差 ', 'Need ') + missN + t(' 個鏡像格', ' 个镜像格', ' mirror squares') + '</div>';
else if (extraN > 0) md = '<div class="gb-delta over">' + t('多了 ', '多了 ', 'Too many by ') + extraN + t(' 格', ' 格', ' parts') + '</div>';
else md = '<div class="gb-delta ok">' + t('鏡像格齊了！', '镜像格齐了！', 'Mirror squares complete!') + '</div>';
resultEl.innerHTML = t('種子 ', '种子 ', 'Seed ') + Object.keys(seedMap(ch)).length + t(' 格 · 已塗鏡像 ', ' 格 · 已涂镜像 ', ' squares · mirror painted ') + okN + md;
return;
}
if (ch.kind === 'scenario') {
var preview = selectedId ? scenarioCells(ch, selectedId) : rectCells(0, 0, ch.cols || 4, ch.rows || 3);
var m0 = measureShape(preview);
resultEl.textContent = t('目前預覽面積：', '目前预览面积：', 'Preview area so far: ') + m0.count + t(' 平方厘米', ' 平方厘米', ' square centimetres') +
(selectedId === 'discard' ? t('（已丟掉一塊）', '（已丢掉一块）', ' (piece discarded)') : t('（與原圖比較）', '（与原图比较）', ' (compared with original)'));
return;
}
if (ch.kind === 'join_demo' || ch.kind === 'choice') {
var sep = separatePeri(ch);
var jc = joinedCells(ch);
var mj = measureShape(jc);
var areaA = ch.a.w * ch.a.h;
var areaB = ch.b.w * ch.b.h;
resultEl.innerHTML =
t('總面積：', '总面积：', 'Total area: ') + (areaA + areaB) + t(' 平方厘米（不變）', ' 平方厘米（不变）', ' square centimetres (unchanged)') + '<br>' +
t('分開時周界和：', '分开时周界和：', 'Perimeter sum when apart: ') + sep + t(' cm', ' cm', ' cm') + '<br>' +
(joined
? (t('相貼後周界：', '相贴后周界：', 'Perimeter after joining: ') + mj.peri + t(' cm（已扣內部邊）', ' cm（已扣内部边）', ' cm (internal edges deducted)'))
: t('按「左右相貼」看周界變短', '按“左右相贴”看周界变短', 'Press "Join left and right" to see perimeter shorten'));
return;
}
var m = measureShape(cells);
if (ch.kind === 'erase_practice') {
resultEl.textContent = t('剩餘：', '剩余：', 'Remaining: ') + m.count + ' / ' + ch.expectCount +
t(' 平方厘米（目標）· 原圖 ', ' 平方厘米（目标）· 原图 ', ' square centimetres (target) · original ') + ch.area;
return;
}
if (ch.kind === 'paint_l') {
var shapeTip = m.count
? (m.isRect ? t('（長方形）', '（长方形）', '(rectangle)') : t('（非長方形／拼砌）', '（非长方形／拼砌）', '(not a rectangle / tiled)'))
: '';
var delta = ch.area - m.count;
var deltaHtml = '';
if (m.count === 0) {
deltaHtml = '<div class="gb-delta need">' + t('目標 ', '目标 ', 'Target ') + ch.area + t(' 格 · 先拖一格試試', ' 格 · 先拖一格试试', ' squares · drag one square to try') + '</div>';
} else if (delta > 0) {
deltaHtml = '<div class="gb-delta need">' + t('還差 ', '还差 ', 'Need ') + delta + t(' 格', ' 格', ' parts') + '</div>';
} else if (delta < 0) {
deltaHtml = '<div class="gb-delta over">' + t('多了 ', '多了 ', 'Too many by ') + (-delta) + t(' 格', ' 格', ' parts') + '</div>';
} else {
deltaHtml = '<div class="gb-delta ok">' + t('格數剛好！再檢查形狀', '格数刚好！再检查形状', 'Square count correct! Check the shape') + '</div>';
}
resultEl.innerHTML = t('拼砌後：', '拼砌后：', 'After tiling: ') + m.count + ' / ' + ch.area +
t(' 平方厘米', ' 平方厘米', ' square centimetres') + shapeTip + deltaHtml;
return;
}
if (ch.kind === 'paint_join') {
var dJoin = ch.expectCount - m.count;
var dJoinHtml = '';
if (m.count === 0) {
dJoinHtml = '<div class="gb-delta need">' + t('目標 ', '目标 ', 'Target ') + ch.expectCount + t(' 格 · 任意形狀都可以', ' 格 · 任意形状都可以', ' squares · any shape is fine') + '</div>';
} else if (dJoin > 0) {
dJoinHtml = '<div class="gb-delta need">' + t('還差 ', '还差 ', 'Need ') + dJoin + t(' 格', ' 格', ' parts') + '</div>';
} else if (dJoin < 0) {
dJoinHtml = '<div class="gb-delta over">' + t('多了 ', '多了 ', 'Too many by ') + (-dJoin) + t(' 格', ' 格', ' parts') + '</div>';
} else {
dJoinHtml = '<div class="gb-delta ok">' + t('格數剛好！看周界如何扣內邊', '格数刚好！看周界如何扣内边', 'Square count correct! See how perimeter deducts internal edges') + '</div>';
}
resultEl.innerHTML = t('面積：', '面积：', 'Area: ') + m.count + ' / ' + ch.expectCount +
t(' 平方厘米', ' 平方厘米', ' square centimetres') + dJoinHtml + '<br>' +
(m.count > 0
? (t('周界：', '周界：', 'Perimeter: ') + m.peri + t(' cm（外圍；內部邊 ', ' cm（外围；内部边 ', ' cm (outside; internal edges ') +
m.internalEdges + t(' 段已扣）', ' 段已扣）', ' segments deducted)'))
: t('先拖出格子，再觀察周界', '先拖出格子，再观察周界', 'Drag out squares first, then observe perimeter'));
return;
}
resultEl.textContent = '';
}
function paintStreak() {
if (!streakEl) return;
if (streak >= 1 && !quizMode) {
streakEl.textContent = t('連勝 ' + streak, '连胜 ' + streak, 'Streak ' + streak);
streakEl.classList.add('show');
} else {
streakEl.textContent = '';
streakEl.classList.remove('show');
}
}
function onSolved(msg) {
solved = true;
streak++;
paintStreak();
showingAnswer = false;
answerEl.classList.remove('show');
setFeedback(msg || t('✓ 過關！', '✓ 过关！', '✓ Cleared!'), '#2e7d32');
nextBtn.hidden = quizMode ? true : false;
checkBtn.disabled = true;
redraw();
root.setAttribute('data-gb-answer', answerValue);
if (!quizMode) {
try {
if (window.UnitCommon && UnitCommon.completeInteractiveVisualQuest) {
UnitCommon.completeInteractiveVisualQuest(eventKey, {
skillId: skillId,
cpaStage: 'pictorial',
detail: { mode: mode, index: idx }
});
}
} catch (e0) {}
}
sfx('fanfare', 'medium');
try { if (window.SfxEngine && SfxEngine.play) SfxEngine.play('correct'); } catch (e1) {}
fire(root, eventKey, {
action: 'solved',
mode: mode,
index: idx,
quizAnswer: answerValue
});
}
function gradeNow(announce) {
var ch = current();
if (ch.kind === 'scenario' || ch.kind === 'choice' || ch.kind === 'join_demo' || ch.kind === 'pick_segment') {
var want = ch.correctId || ch.correctChoice;
if (!selectedId) {
if (announce) setFeedback(t('先點選一個選項。', '先点选一个选项。', 'Tap an option first.'), '#ef6c00');
return false;
}
if (ch.kind === 'join_demo' && !joined && selectedId === 'area_same_peri_down') {
}
if (selectedId === want) return true;
if (announce) {
if (ch.kind === 'pick_segment') {
setFeedback(selectedId === 'slant'
? t('那是斜邊，不是垂直高。高要與底垂直。', '那是斜边，不是垂直高。高要与底垂直。', 'That is the slant side, not perpendicular height. Height must be perpendicular to the base.')
: t('還未對。面積公式要用垂直高（⊥ 底）。', '还未对。面积公式要用垂直高（⊥ 底）。', 'Not yet. Area formulae need perpendicular height (⊥ base).'), '#c62828');
} else {
setFeedback(t('還未對。想想：丟掉才改面積；相貼只改周界。', '还未对。想想：丢掉才改面积；相贴只改周界。', 'Not yet. Dropping a piece changes area; joining only changes perimeter.'), '#c62828');
}
}
return false;
}
if (ch.kind === 'paint_height') {
var mapsG = shapeMaps(ch);
var keysH = Object.keys(mapsG.heightCells);
var okH = keysH.every(function (k) { return cells[k]; });
var onlyH = Object.keys(cells).every(function (k) { return mapsG.heightCells[k]; });
if (okH && onlyH && Object.keys(cells).length === keysH.length) {
clearOverlays();
return true;
}
if (announce) {
clearOverlays();
Object.keys(cells).forEach(function (ck) {
if (!mapsG.heightCells[ck]) extraOverlay[ck] = cells[ck];
});
keysH.forEach(function (hk) {
if (!cells[hk]) missOverlay[hk] = mapsG.heightCells[hk];
});
redraw();
var slantHitG = Object.keys(cells).some(function (k) { return mapsG.slantCells[k] && !mapsG.heightCells[k]; });
setFeedback(slantHitG
? t('你塗到斜邊了。擦掉紅格，改塗垂直高（橘框）。', '你涂到斜边了。擦掉红格，改涂垂直高（橘框）。', 'You painted the slant side. Erase red squares and paint perpendicular height (orange frame).')
: t('垂直高是與底垂直的格柱。對照橘框再試。', '垂直高是与底垂直的格柱。对照橘框再试。', 'Perpendicular height is the cell column at right angles to the base. Match the orange frame.'), '#ef6c00');
}
return false;
}
if (ch.kind === 'mirror_paint') {
var expG = expectMirror(ch);
var keysM = Object.keys(expG);
var okM = keysM.every(function (k) { return cells[k]; });
var onlyM = Object.keys(cells).every(function (k) { return expG[k]; });
if (okM && onlyM && Object.keys(cells).length === keysM.length) {
clearOverlays();
return true;
}
if (announce) {
clearOverlays();
Object.keys(cells).forEach(function (ck) {
if (!expG[ck]) extraOverlay[ck] = cells[ck];
});
keysM.forEach(function (mk) {
if (!cells[mk]) missOverlay[mk] = expG[mk];
});
redraw();
setFeedback(t('鏡像要到軸距離相等。紅格多了、橘框還缺。', '镜像要到轴距离相等。红格多了、橘框还缺。', 'Mirror cells must be the same distance from the axis. Too many red cells; orange frame still missing some.'), '#ef6c00');
}
return false;
}
if (ch.kind === 'erase_practice') {
var m = measureShape(cells);
if (m.count !== ch.expectCount) {
if (announce) {
setFeedback(m.count > ch.expectCount
? t('還要再擦掉一些格。', '还要再擦掉一些格。', 'Erase a few more squares.')
: t('擦太多了，可清除後再試。', '擦太多了，可清除后再试。', 'You erased too many — clear and try again.'), '#ef6c00');
}
return false;
}
return true;
}
if (ch.kind === 'paint_l') {
var m2 = measureShape(cells);
var ghostL = lShapeCells(ch.area, workCols, workRows);
if (m2.count !== ch.area) {
if (announce) {
clearOverlays();
Object.keys(cells).forEach(function (ck) {
if (!ghostL[ck]) extraOverlay[ck] = cells[ck];
});
Object.keys(ghostL).forEach(function (gk) {
if (!cells[gk]) missOverlay[gk] = ghostL[gk];
});
var missKeys = Object.keys(missOverlay);
if (missKeys.length > 8) {
var trimmed = {};
for (var mi = 0; mi < 8; mi++) trimmed[missKeys[mi]] = missOverlay[missKeys[mi]];
missOverlay = trimmed;
}
redraw();
setFeedback(m2.count === 0
? t('先在右側「可拖這裡」拖出圖形。', '先在右侧“可拖这里”拖出图形。', 'Drag a shape in the right "drag here" panel first.')
: (m2.count > ch.area
? t('多了 ', '多了 ', 'Too many by ') + (m2.count - ch.area) + t(' 格（紅格）。擦掉一些再試。', ' 格（红格）。擦掉一些再试。', ' squares (red). Erase some and try again.')
: t('還差 ', '还差 ', 'Need ') + (ch.area - m2.count) + t(' 格（橘框提示）。繼續拖曳。', ' 格（橘框提示）。继续拖曳。', ' squares (orange hint). Keep dragging.')),
'#ef6c00');
}
return false;
}
if (ch.requireNonRect && m2.isRect) {
if (announce) {
clearOverlays();
redraw();
setFeedback(t('格數對了，但這是長方形。改成 L 形：擦掉一角再補邊。', '格数对了，但这是长方形。改成 L 形：擦掉一角再补边。', 'Cell count is right, but this is a rectangle. Make an L-shape: erase a corner and add along the edge.'), '#ef6c00');
}
return false;
}
clearOverlays();
return true;
}
if (ch.kind === 'paint_join') {
var m3 = measureShape(cells);
if (m3.count !== ch.expectCount) {
if (announce) {
clearOverlays();
setFeedback(m3.count === 0
? t('先拖曳／點格畫出圖形。', '先拖曳／点格画出图形。', 'Drag or tap squares to draw the shape first.')
: (m3.count > ch.expectCount
? t('多了 ', '多了 ', 'Too many by ') + (m3.count - ch.expectCount) + t(' 格。點格可擦掉再試。', ' 格。点格可擦掉再试。', ' squares. Tap squares to erase and try again.')
: t('還差 ', '还差 ', 'Need ') + (ch.expectCount - m3.count) + t(' 格。任意形狀都可以。', ' 格。任意形状都可以。', ' squares. Any shape is fine.')),
'#ef6c00');
}
return false;
}
clearOverlays();
return true;
}
return false;
}
function resetChallengeState() {
solved = false;
showingAnswer = false;
selectedId = null;
tool = 'paint';
answerEl.classList.remove('show');
nextBtn.hidden = true;
checkBtn.disabled = false;
setFeedback('');
clearOverlays();
var ch = current();
joined = (ch.kind === 'choice');
if (ch.kind === 'erase_practice') {
cells = rectCells(0, 0, ch.cols || 4, ch.rows || 3);
} else if (ch.kind === 'paint_l' || ch.kind === 'paint_join' || ch.kind === 'paint_height' || ch.kind === 'mirror_paint') {
cells = {};
} else if (ch.kind === 'scenario') {
cells = rectCells(0, 0, ch.cols || 4, ch.rows || 3);
} else {
cells = {};
}
}
function renderChallenge() {
hasInteracted = false;
var ch = current();
if (qnumEl) {
qnumEl.textContent = t('第 ' + (idx + 1) + ' / ' + challenges.length + ' 題', '第 ' + (idx + 1) + ' / ' + challenges.length + ' 题', 'Question ' + (idx + 1) + ' / ' + challenges.length);
}
paintStreak();
if (promptEl) {
promptEl.textContent = t(ch.promptZh, ch.promptSc, ch.promptEn);
}
resetChallengeState();
buildPanels();
buildTools();
redraw();
updateResult();
fire(root, eventKey, { action: 'mount', mode: mode, index: idx });
}
clearBtn.onclick = function () {
if (solved && quizMode) return; // quiz already scored — do not unlock for re-submit
sfx('click', 'light');
resetChallengeState();
buildTools();
redraw();
updateResult();
fire(root, eventKey, { action: 'reset', mode: mode });
};
checkBtn.onclick = function () {
if (solved) return;
showingAnswer = false;
answerEl.classList.remove('show');
if (gradeNow(true)) {
var ch = current();
onSolved(t('✓ 過關！', '✓ 过关！', '✓ Well done!') + ' ' + t(ch.answerZh, ch.answerSc, ch.answerEn).replace(/^答案：|^示范答案：|^示範答案：/, ''));
} else {
sfx('wrong', 'light');
fire(root, eventKey, {
action: 'check-fail',
mode: mode,
index: idx,
hint: feedbackEl ? feedbackEl.textContent : ''
});
}
};
revealBtn.onclick = function () {
if (quizMode) return; // never leak answers in quiz
var ch = current();
showingAnswer = true;
solved = false;
if (ch.kind === 'scenario' || ch.kind === 'choice' || ch.kind === 'join_demo') {
selectedId = ch.correctId || ch.correctChoice;
if (ch.kind === 'join_demo') joined = true;
buildTools();
}
if (ch.kind === 'paint_l') {
cells = lShapeCells(ch.area, workCols, workRows);
}
if (ch.kind === 'erase_practice') {
cells = rectCells(0, 0, ch.cols || 4, ch.rows || 3);
var ks = Object.keys(cells);
for (var i = 0; i < (ch.discard || 3) && ks.length; i++) {
delete cells[ks[ks.length - 1 - i]];
}
}
if (ch.kind === 'paint_join') {
cells = {};
var n = 0;
for (var y = 0; y < workRows && n < ch.expectCount; y++) {
for (var x = 0; x < workCols && n < ch.expectCount; x++) {
cells[cellKey(x, y)] = { x: x, y: y };
n++;
}
}
}
if (ch.kind === 'paint_height') {
cells = Object.assign({}, shapeMaps(ch).heightCells);
}
if (ch.kind === 'mirror_paint') {
cells = Object.assign({}, expectMirror(ch));
}
if (ch.kind === 'pick_segment') {
selectedId = ch.correctId;
buildTools();
}
answerEl.classList.add('show');
answerEl.textContent = t(ch.answerZh, ch.answerSc, ch.answerEn);
setFeedback(t('已點出示範答案。', '已点出示范答案。', 'Model answer shown.'), '#2e7d32');
redraw();
updateResult();
fire(root, eventKey, { action: 'reveal', mode: mode, index: idx });
};
nextBtn.onclick = function () {
sfx('click', 'light');
idx = (idx + 1) % challenges.length;
renderChallenge();
fire(root, eventKey, { action: 'next', mode: mode, index: idx });
};
renderChallenge();
function relocalizeCopy() {
var ch = current();
if (!ch) return;
var titleEl = root.querySelector('[data-gb="title"]');
var capEl = root.querySelector('[data-gb="cap"]');
var scaleEl = root.querySelector('[data-gb="scaleTxt"]');
if (titleEl) titleEl.textContent = titleForMode();
if (capEl) capEl.textContent = capForMode();
if (scaleEl) scaleEl.textContent = scaleLabel();
if (clearBtn) clearBtn.textContent = t('清除重畫', '清除重画', 'Clear and redraw');
if (checkBtn) checkBtn.textContent = t('檢查答案', '检查答案', 'Check answer');
if (revealBtn) revealBtn.textContent = t('看示範答案', '看示范答案', 'Show sample answer');
if (nextBtn) nextBtn.textContent = t('下一題', '下一题', 'Next question');
if (qnumEl) {
qnumEl.textContent = t('第 ' + (idx + 1) + ' / ' + challenges.length + ' 題', '第 ' + (idx + 1) + ' / ' + challenges.length + ' 题', 'Question ' + (idx + 1) + ' / ' + challenges.length);
}
paintStreak();
if (promptEl) promptEl.textContent = t(ch.promptZh, ch.promptSc, ch.promptEn);
if (answerEl && answerEl.classList.contains('show')) {
answerEl.textContent = t(ch.answerZh, ch.answerSc, ch.answerEn);
}
var coachTxt = root.querySelector('[data-gb-coach] span:last-child');
if (coachTxt) coachTxt.textContent = t('試拖一格', '试拖一格', 'Try dragging a square');
var plEls = root.querySelectorAll('.gb-panel-label');
if (ch.kind === 'mirror_paint' && plEls[0]) plEls[0].textContent = t('可拖這裡 · 塗鏡像格', '可拖这里 · 涂镜像格', 'Drag here · paint mirror squares');
else if (ch.kind === 'paint_height' && plEls[0]) plEls[0].textContent = t('可拖這裡 · 塗垂直高', '可拖这里 · 涂垂直高', 'Drag here · paint perpendicular height');
else if (ch.kind === 'pick_segment' && plEls[0]) plEls[0].textContent = t('看圖選垂直高', '看图选垂直高', 'Pick the perpendicular height from the picture');
else if ((mode === 'conserve_compare' || ch.kind === 'paint_l') && plEls.length >= 2) {
plEls[0].textContent = t('原圖（鎖定）', '原图（锁定）', 'Original (locked)');
plEls[1].textContent = t('拼砌後 · 可拖這裡', '拼砌后 · 可拖这里', 'After tiling · drag here');
}
if (feedbackEl && !solved && !showingAnswer) feedbackEl.textContent = '';
buildTools();
updateResult();
redraw();
}
if (!root._gbLangBound) {
root._gbLangBound = true;
document.addEventListener('writtenLangRelocalize', relocalizeCopy);
}
var api = { el: root, mode: mode, gradeNow: gradeNow, relocalize: relocalizeCopy };
root._mathGeoBoard = api;
return api;
}
function mountPack(opts) {
opts = opts || {};
var root = resolveRoot(opts.root);
if (!root) return null;
injectCSS();
var sc = isSC();
function t(zh, sc2, en) {
if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc2, en);
if (window.UnitCommon && UnitCommon.t) return UnitCommon.t(zh, sc2, en);
try { if (localStorage.getItem('lang') === 'en') return (en != null && en !== '') ? en : zh; } catch (e) {}
try { if (localStorage.getItem('lang') === 'sc') return (sc2 != null && sc2 !== '') ? sc2 : zh; } catch (e2) {}
return zh;
}
root.innerHTML =
'<div class="gb-mount" style="padding-top:10px">' +
'<div class="gb-title">' + t('✏️ 拼砌畫板題包', '✏️ 拼砌画板题包', '✏️ Tiling Grid Challenge Pack') + '</div>' +
'<div class="gb-cap">' + t('三組任務：丟掉一塊 · 面積守恆 · 內部邊與周界。每組可檢查／看示範答案。', '三组任务：丢掉一块 · 面积守恒 · 内部边与周界。每组可检查／看示范答案。', 'Three tasks: discard a piece · area conservation · internal edges and perimeter. Each can be checked or show model answer.') + '</div>' +
'<div class="gb-tools" data-gbp="tabs"></div>' +
'<div data-gbp="host"></div>' +
'</div>';
var tabs = root.querySelector('[data-gbp="tabs"]');
var host = root.querySelector('[data-gbp="host"]');
var modes = [
{ id: 'cut_discard', zh: '丟掉一塊', sc: '丢掉一块', en: 'Discard a piece' },
{ id: 'conserve_compare', zh: '面積守恆', sc: '面积守恒', en: 'Area conservation' },
{ id: 'peri_internal', zh: '周界扣內邊', sc: '周界扣内边', en: 'Perimeter minus internal edges' }
];
var active = 'cut_discard';
function show(id) {
active = id;
Array.prototype.forEach.call(tabs.querySelectorAll('.gb-tool'), function (b) {
b.classList.toggle('is-on', b.getAttribute('data-mode') === id);
});
host.innerHTML = '<div id="gbPackInner"></div>';
mount({
root: 'gbPackInner',
mode: id,
eventKey: (opts.eventKey || 'u12v_geoboard') + '_' + id,
skillId: '4S2',
testId: 'u12-geo-board-' + id
});
}
modes.forEach(function (m) {
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'gb-tool';
btn.setAttribute('data-mode', m.id);
btn.textContent = t(m.zh, m.sc, m.en);
btn.onclick = function () { show(m.id); };
tabs.appendChild(btn);
});
show(active);
root.setAttribute('data-ad-interactive', 'geo-board-pack');
root.setAttribute('data-cpa-skill', '4S2');
return { el: root };
}
function gradeMounted(container, announce) {
if (!container || !container._mathGeoBoard || !container._mathGeoBoard.gradeNow) return false;
return !!container._mathGeoBoard.gradeNow(!!announce);
}
return {
mount: mount,
mountPack: mountPack,
gradeMounted: gradeMounted,
PACKS: PACKS,
measureShape: measureShape,
lShapeCells: lShapeCells,
honestAreaGeom: honestAreaGeom,
drawHonestAreaShape: drawHonestAreaShape
};
})();
