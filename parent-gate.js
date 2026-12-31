/**
 * parent-gate.js — adult verification before parent-only and purchase UI.
 * Passcode / Face ID is used when the device can evaluate it. If that check
 * cannot run or is unavailable, a crisp 2-second adult mental-math or
 * birth-year age prompt plus a short press-and-hold is the fallback.
 * A successful check is remembered in this web session long enough to cover
 * open-paywall → StoreKit purchase (Wave Energy-P0: 12 min, was 2 min).
 */
var ParentGate = (function(){
 'use strict';
 var KEY = 'hkc_parent_gate_until';
 var ATTEMPTS_KEY = 'hkc_parent_gate_attempts';
 var LOCK_KEY = 'hkc_parent_gate_locked_until';
 /** Wave Energy-P0: cover paywall browse + purchase without a second gate. */
 var TTL_MS = 12 * 60 * 1000;
 var MAX_ATTEMPTS = 3;
 var LOCK_MS = 30 * 1000;
 var HOLD_MS = 650;
 var inerted = [];
 var returnFocus = null;
 function isSC(){
 try {
 if (window.HKCi18n && HKCi18n.isSC) return HKCi18n.isSC();
 return localStorage.getItem('lang') === 'sc';
 } catch(e){ return false; }
 }
 function isEN(){
 try {
 if (window.HKCi18n && HKCi18n.isEN) return HKCi18n.isEN();
 return localStorage.getItem('lang') === 'en';
 } catch(e){ return false; }
 }
 function t(zh, sc, en){
 if (window.HKCi18n && HKCi18n.t) return HKCi18n.t(zh, sc, en);
 if (isEN()) return (en != null && en !== '') ? en : zh;
 if (isSC()) return (sc != null && sc !== '') ? sc : zh;
 return zh;
 }
 function isUnlocked(){
 try { return Number(sessionStorage.getItem(KEY) || 0) > Date.now(); } catch(e){ return false; }
 }
 function unlock(){
 try {
 sessionStorage.setItem(KEY, String(Date.now() + TTL_MS));
 sessionStorage.removeItem(ATTEMPTS_KEY);
 sessionStorage.removeItem(LOCK_KEY);
 } catch(e){}
 }
 function removeGate(){
 var old = document.getElementById('parentGateOverlay');
 if (old && old._unlockTimer) {
 clearTimeout(old._unlockTimer);
 old._unlockTimer = null;
 }
 if (old && old.parentNode) old.parentNode.removeChild(old);
 for (var i = 0; i < inerted.length; i++) {
 if (!inerted[i].hadInert) inerted[i].el.removeAttribute('inert');
 }
 inerted = [];
 if (returnFocus && returnFocus.focus) {
 try { returnFocus.focus(); } catch(e){}
 }
 returnFocus = null;
 }
 function request(options){
 options = options || {};
 if (isUnlocked()) {
 if (options.onSuccess) options.onSuccess();
 return;
 }
 try {
 if (window.EventTracker) EventTracker.log('parent_gate_open', { gateReason: options.reason || 'unknown' });
 } catch(eOpen){}
 var nativePlatform = (window.__deviceInfo && window.__deviceInfo.platform) || '';
 var isNativeApp = nativePlatform === 'iOS' || nativePlatform === 'Android';
 if (isNativeApp && !options._nativeAttempted &&
 window.AndroidApp && typeof window.AndroidApp.requestParentAuth === 'function') {
 options._nativeAttempted = true;
 var settled = false;
 // Passcode / Face ID when the device can evaluate it.
 // Security hardening (v4.1): NEVER auto-fallback to the JS challenge on timeout —
 // only an explicit native 'unavailable' (device without passcode/biometric) opens
 // the hardened adult challenge. Timeout fails closed.
 var timeoutTimer = setTimeout(function(){
 if (settled) return;
 settled = true;
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'native', ok:0, reason:'timeout' }); } catch(eLog){}
 if (options.onCancel) options.onCancel();
 }, 60000);
 window.AndroidApp.requestParentAuth(function(verified){
 var granted = verified === true;
 if (granted) {
 clearTimeout(timeoutTimer);
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'native', ok:1 }); } catch(eLog){}
 unlock();
 if (settled) removeGate();
 settled = true;
 if (options.onSuccess) options.onSuccess();
 return;
 }
 if (settled) return;
 settled = true;
 clearTimeout(timeoutTimer);
 if (verified === 'unavailable') {
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'native', ok:0, reason:'unavailable' }); } catch(eUn){}
 showAdultChallenge(options);
 return;
 }
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'native', ok:0, reason:'denied' }); } catch(eLog2){}
 if (options.onCancel) options.onCancel();
 });
 return;
 }
 if (isNativeApp && options._nativeAttempted) {
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'native', ok:0, reason:'unavailable' }); } catch(eUnavailable){}
 if (options.onCancel) options.onCancel();
 return;
 }
 showAdultChallenge(options);
 }
 function ensureGateStyle(){
 if (!document || !document.head || document.getElementById('parentGateStyle')) return;
 var st = document.createElement('style');
 st.id = 'parentGateStyle';
 st.textContent =
 '#parentGateAnswer::-webkit-outer-spin-button,#parentGateAnswer::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}' +
 '#parentGateAnswer{-moz-appearance:textfield;appearance:textfield;box-sizing:border-box}' +
 '#parentGateConfirm{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}' +
 '#parentGateConfirm .pg-hold-fill{position:absolute;left:0;top:0;bottom:0;width:0%;background:#1b7a3d;transition:none;pointer-events:none}' +
 '#parentGateConfirm.is-holding .pg-hold-fill{width:100%;transition:width 0.65s linear}' +
 '#parentGateConfirm .pg-hold-label{position:relative;z-index:1}';
 document.head.appendChild(st);
 }
 function showAdultChallenge(options){
 options = options || {};
 removeGate();
 ensureGateStyle();
 // Kids Category 1.3 & Google Play Families compliant adult-only fallback
 // (used ONLY when device has no passcode/biometrics): clean Arabic-digit
 // 2-digit mental addition/subtraction with carry/borrow & birth-year age
 // prompts that P1–P3 children cannot randomly guess yet Hong Kong parents
 // solve in 1–2 seconds, paired with a crisp 0.65s deliberate press-and-hold.
 var ADULT_PROMPTS = [
 { zh: '請問：36 ＋ 27 ＝？', sc: '请问：36 ＋ 27 ＝？', en: 'What is 36 + 27?', ans: 63 },
 { zh: '請問：84 − 29 ＝？', sc: '请问：84 − 29 ＝？', en: 'What is 84 − 29?', ans: 55 },
 { zh: '請問：48 ＋ 35 ＝？', sc: '请问：48 ＋ 35 ＝？', en: 'What is 48 + 35?', ans: 83 },
 { zh: '請問：73 − 28 ＝？', sc: '请问：73 − 28 ＝？', en: 'What is 73 − 28?', ans: 45 },
 { zh: '請問：57 ＋ 28 ＝？', sc: '请问：57 ＋ 28 ＝？', en: 'What is 57 + 28?', ans: 85 },
 { zh: '請問：91 − 34 ＝？', sc: '请问：91 − 34 ＝？', en: 'What is 91 − 34?', ans: 57 },
 { zh: '今年 2026 年，若家長生於 1986 年，今年幾歲？', sc: '今年 2026 年，若家长生于 1986 年，今年几岁？', en: 'If a parent was born in 1986, how old are they in 2026?', ans: 40 },
 { zh: '今年 2026 年，若家長生於 1982 年，今年幾歲？', sc: '今年 2026 年，若家长生于 1982 年，今年几岁？', en: 'If a parent was born in 1982, how old are they in 2026?', ans: 44 }
 ];
 var pickedPrompt = ADULT_PROMPTS[Math.floor(Math.random() * ADULT_PROMPTS.length)];
 var promptText = t(pickedPrompt.zh, pickedPrompt.sc, pickedPrompt.en);
 var answer = pickedPrompt.ans;
 var attempts = 0;
 var lockedUntil = 0;
 try {
 attempts = Number(sessionStorage.getItem(ATTEMPTS_KEY) || 0);
 lockedUntil = Number(sessionStorage.getItem(LOCK_KEY) || 0);
 } catch(e){}
 if (lockedUntil && lockedUntil <= Date.now()) {
 attempts = 0;
 lockedUntil = 0;
 try {
 sessionStorage.removeItem(ATTEMPTS_KEY);
 sessionStorage.removeItem(LOCK_KEY);
 } catch(e){}
 }
 returnFocus = document.activeElement;
 var overlay = document.createElement('div');
 overlay.id = 'parentGateOverlay';
 overlay.setAttribute('role', 'dialog');
 overlay.setAttribute('aria-modal', 'true');
 overlay.setAttribute('aria-labelledby', 'parentGateTitle');
 overlay.style.cssText = 'position:fixed;inset:0;z-index:20000;background:rgba(13,33,55,.88);display:flex;align-items:center;justify-content:center;padding:20px;';
 overlay.innerHTML =
 '<div style="width:min(380px,94vw);background:#fff;border-radius:22px;padding:24px 20px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.35)">' +
 '<div style="font-size:2rem">👨‍👩‍👧</div>' +
 '<h2 id="parentGateTitle" style="margin:8px 0;color:#143a57;font-size:1.2rem">' +
 t('請家長完成驗證', '请家长完成验证', 'Parent verification') + '</h2>' +
 '<p style="color:#5a6282;line-height:1.5;margin:0 0 8px">' +
 t('此區域包含家長資料、外部操作或購買選項。請成年人完成驗證（先計算，再按住確認）。',
 '此区域包含家长资料、外部操作或购买选项。请成年人完成验证（先计算，再按住确认）。',
 'This area includes parent information, external actions, or purchase options. An adult should work out the answer, then press and hold to confirm.') + '</p>' +
 '<p id="parentGateNoChargeNote" style="color:#1b5e20;background:#eef8f0;border:1px solid #c8e6c9;border-radius:10px;padding:7px 10px;font-size:.82rem;font-weight:700;line-height:1.4;margin:0 0 14px">' +
 t('🔒 此驗證不會產生任何收費，僅確認由家長檢視資料或方案。',
 '🔒 此验证不会产生任何收费，仅确认由家长检视资料或方案。',
 '🔒 This check will never charge you — it only confirms a grown-up is viewing parent info or plans.') + '</p>' +
 '<label for="parentGateAnswer" style="display:block;font-weight:900;color:#143a57;margin-bottom:8px;line-height:1.45">' +
 promptText + '</label>' +
 '<input id="parentGateAnswer" type="number" inputmode="numeric" autocomplete="off" placeholder="' +
 t('請輸入數字答案', '请输入数字答案', 'Enter numeric answer') + '" ' +
 'style="width:100%;min-height:52px;border:2px solid #bfe0f5;border-radius:14px;text-align:center;font-size:1.4rem;font-weight:900">' +
 '<p id="parentGateError" role="alert" aria-live="polite" style="min-height:22px;color:#b71c1c;margin:8px 0 0"></p>' +
 '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">' +
 '<button type="button" id="parentGateCancel" style="min-height:48px;border:1px solid #d8eaf6;border-radius:14px;background:#fff;color:#143a57;font-weight:800;cursor:pointer">' +
 t('取消', '取消', 'Cancel') + '</button>' +
 '<button type="button" id="parentGateConfirm" style="min-height:48px;border:0;border-radius:14px;background:#2f7fbf;color:#fff;font-weight:900;cursor:pointer">' +
 '<span class="pg-hold-fill" aria-hidden="true"></span>' +
 '<span class="pg-hold-label" id="parentGateConfirmLabel">' + t('按住確認', '按住确认', 'Hold to confirm') + '</span>' +
 '</button>' +
 '</div>' +
 '</div>';
 document.body.appendChild(overlay);
 var bodyChildren = document.body.children || [];
 for (var ci = 0; ci < bodyChildren.length; ci++) {
 var child = bodyChildren[ci];
 if (child === overlay) continue;
 inerted.push({ el: child, hadInert: child.hasAttribute && child.hasAttribute('inert') });
 if (child.setAttribute) child.setAttribute('inert', '');
 }
 var input = document.getElementById('parentGateAnswer');
 var error = document.getElementById('parentGateError');
 var confirmBtn = document.getElementById('parentGateConfirm');
 function applyTemporaryLock(){
 error.style.color = '#b71c1c';
 error.textContent = t(
 '嘗試次數過多，30 秒後可再試。',
 '尝试次数过多，30 秒后可再试。',
 'Too many attempts. You can try again in 30 seconds.'
 );
 input.disabled = true;
 confirmBtn.disabled = true;
 if (overlay._unlockTimer) clearTimeout(overlay._unlockTimer);
 var wait = Math.max(0, lockedUntil - Date.now());
 overlay._unlockTimer = setTimeout(function(){
 overlay._unlockTimer = null;
 if (!document.getElementById('parentGateOverlay')) return;
 attempts = 0;
 lockedUntil = 0;
 try {
 sessionStorage.removeItem(ATTEMPTS_KEY);
 sessionStorage.removeItem(LOCK_KEY);
 } catch(e){}
 input.disabled = false;
 confirmBtn.disabled = false;
 error.textContent = t(
 '可以再試一次。',
 '可以再试一次。',
 'You can try again now.'
 );
 try { input.focus(); } catch(eFocus){}
 }, wait);
 }
 function confirm(){
 if (Date.now() < lockedUntil) return;
 var rawVal = String(input.value || '').trim();
 if (!rawVal || Number(rawVal) !== answer) {
 try { if (window.EventTracker) EventTracker.log('parent_gate_attempt', { method:'web', ok:0 }); } catch(eLog){}
 attempts++;
 try { sessionStorage.setItem(ATTEMPTS_KEY, String(attempts)); } catch(e){}
 if (attempts >= MAX_ATTEMPTS) {
 lockedUntil = Date.now() + LOCK_MS;
 try { sessionStorage.setItem(LOCK_KEY, String(lockedUntil)); } catch(e){}
 applyTemporaryLock();
 return;
 }
 error.style.color = '#b71c1c';
 error.textContent = t('答案不正確，請成年人再試一次。', '答案不正确，请成年人再试一次。', 'Incorrect answer. Please ask an adult to try again.');
 input.select();
 return;
 }
 unlock();
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'web', ok:1, gateReason: options.reason || 'unknown' }); } catch(eLog){}
 removeGate();
 if (options.onSuccess) options.onSuccess();
 }
 document.getElementById('parentGateCancel').onclick = function(){
 try { if (window.EventTracker) EventTracker.log('parent_gate_result', { method:'web', ok:0, reason:'cancelled', gateReason: options.reason || 'unknown' }); } catch(eCancel){}
 removeGate();
 if (options.onCancel) options.onCancel();
 };
 var holdTimer = null;
 var confirmLabel = document.getElementById('parentGateConfirmLabel');
 function setConfirmText(txt){
 if (confirmLabel) confirmLabel.textContent = txt;
 else confirmBtn.textContent = txt;
 }
 function beginHold(e){
 if (e && e.preventDefault) e.preventDefault();
 if (confirmBtn.disabled || Date.now() < lockedUntil || holdTimer) return;
 setConfirmText(t('繼續按住…', '继续按住…', 'Keep holding…'));
 if (confirmBtn.classList) {
 confirmBtn.classList.remove('is-holding');
 void confirmBtn.offsetWidth;
 confirmBtn.classList.add('is-holding');
 }
 holdTimer = setTimeout(function(){
 holdTimer = null;
 if (confirmBtn.classList) confirmBtn.classList.remove('is-holding');
 confirm();
 }, HOLD_MS);
 }
 function cancelHold(ev){
 var wasHolding = !!holdTimer;
 if (holdTimer) clearTimeout(holdTimer);
 holdTimer = null;
 if (confirmBtn.classList) confirmBtn.classList.remove('is-holding');
 if (!confirmBtn.disabled) setConfirmText(t('按住確認', '按住确认', 'Hold to confirm'));
 // Clear short-tap feedback so parents never think the button is broken!
 if (wasHolding && (!ev || ev.type === 'pointerup' || ev.type === 'keyup')) {
 var errEl = document.getElementById('parentGateError');
 if (errEl) {
 errEl.style.color = '#1565c0';
 errEl.textContent = t('👆 請輕按確認掣半秒不放開', '👆 请轻按确认键半秒不放开', '👆 Press and hold Confirm briefly without releasing');
 }
 }
 }
 confirmBtn.onclick = function(e){
 if (e) e.preventDefault();
 var errEl = document.getElementById('parentGateError');
 if (errEl && !errEl.textContent) {
 errEl.style.color = '#1565c0';
 errEl.textContent = t('👆 請輕按確認掣半秒不放開', '👆 请轻按确认键半秒不放开', '👆 Press and hold Confirm briefly without releasing');
 }
 };
 input.oninput = function(){
 if (error && error.textContent) error.textContent = '';
 };
 input.onkeydown = function(e){
 if (e && e.key === 'Enter') {
 e.preventDefault();
 if (confirmBtn && !confirmBtn.disabled) confirmBtn.focus();
 }
 };
 confirmBtn.onpointerdown = beginHold;
 confirmBtn.onpointerup = cancelHold;
 confirmBtn.onpointerleave = cancelHold;
 confirmBtn.onpointercancel = cancelHold;
 confirmBtn.onkeydown = function(e){
 if (e.key === 'Enter' || e.key === ' ') beginHold(e);
 };
 confirmBtn.onkeyup = function(e){
 if (e.key === 'Enter' || e.key === ' ') cancelHold();
 };
 overlay.onkeydown = function(e){
 if (e.key === 'Escape') {
 e.preventDefault();
 document.getElementById('parentGateCancel').click();
 return;
 }
 if (e.key !== 'Tab') return;
 var focusable = overlay.querySelectorAll('input:not([disabled]),button:not([disabled])');
 if (!focusable.length) return;
 var first = focusable[0], last = focusable[focusable.length - 1];
 if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
 else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
 };
 if (lockedUntil > Date.now()) {
 applyTemporaryLock();
 }
 setTimeout(function(){
 if (!input.disabled) input.focus();
 else document.getElementById('parentGateCancel').focus();
 }, 0);
 }
 return { request: request, isUnlocked: isUnlocked, lock: function(){ try { sessionStorage.removeItem(KEY); } catch(e){} } };
})();
