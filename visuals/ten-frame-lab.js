/* visuals/ks1/ten-frame-lab.js — Interactive 3-Mode Ten-Frame Number Sense Lab (1N1 & 1N2)
 * Modes for 1N1 (unitId=101):
 *   1. count — 1–20 Five-wise / Ten-wise counting with CN/EN number words
 *   2. pair  — Vertical Pair-Wise Odd & Even Detective
 *   3. bond  — Interactive Number Bond Split Workbench (Friends of 10 & bonds 8/10/12/15)
 * Mode for 1N2 (unitId=102): Make-10 Addition Workbench
 * Pure ES5, 100% trilingual (TC/SC/EN), zero CJK leaks in EN, 46px+ touch targets.
 */
(function (root) {
  'use strict';
  root.KS1Labs = root.KS1Labs || {};

  var ZH_WORDS = ['零','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
  var EN_WORDS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

  root.KS1Labs['ten-frame-lab'] = function (host, ctx) {
    var t = ctx.t, speak = ctx.speak, sfx = ctx.sfx;
    var isAdd = ctx.unitId === 102;

    if (isAdd) {
      /* ── 1N2 3-Mode Addition & Subtraction Lab: Make-10 Bridge / Break-10 Take Away / Fact Family ── */
      var addMissions = [
        { mode: 'make10', a: 8, b: 5, text: t('在「一鍵湊十」點金豆或按「搬豆湊十」，看 8 + 5 怎樣變成 10 + 3！', '在“一键凑十”点金豆或按“搬豆凑十”，看 8 + 5 怎样变成 10 + 3！', 'In Make-10, tap gold beans or "Move to Make 10" to turn 8 + 5 into 10 + 3!') },
        { mode: 'make10', a: 9, b: 4, text: t('選「9 + 4」把金豆搬進左框，看看 9 需要向 4 借幾顆！', '选“9 + 4”把金豆搬进左框，看看 9 需要向 4 借几颗！', 'Pick 9 + 4 and bridge to 10 — see how many 9 borrows!') },
        { mode: 'break10', subA: 13, subB: 5, text: t('切到「破十減法」，把 13 − 5 從滿十格劃走 5 顆看剩幾顆！', '切到“破十减法”，把 13 − 5 从满十格划走 5 颗看剩几颗！', 'In Break-10, cross out 5 from 13 to see 10 − 5 + 3 = 8!') },
        { mode: 'family', needTaps: 2, text: t('切到「加減四兄弟」，點選任意 2 條同家族的加減算式！', '切到“加减四兄弟”，点选任意 2 条同家族的加减算式！', 'In Fact Family, tap any 2 sibling equations to hear how they link!') }
      ];
      var addMode = 'make10'; // 'make10' | 'break10' | 'family'
      var amIdx = 0;
      var addDone = [false, false, false, false];
      var m10Pairs = [[8, 5], [9, 4], [7, 6], [6, 7]];
      var m10A = 8, m10B = 5, moved = 0;
      var subPairs = [[13, 5], [15, 7], [12, 4], [14, 6], [9, 4]];
      var subA = 13, subB = 5, crossed = 0;
      var famSets = [[6, 4, 10], [8, 5, 13], [9, 6, 15], [7, 5, 12]];
      var famIdx = 0;
      var famA = 6, famB = 4;
      var famTapped = {};
      var showCustom = false;

      function playCountStep(n, isGroupTen) {
        try {
          if (root.HKCSFX) {
            if (isGroupTen && root.HKCSFX.playGroupChime) root.HKCSFX.playGroupChime();
            else if (root.HKCSFX.playCountNote) root.HKCSFX.playCountNote(Math.max(1, n));
            else sfx('pop');
            if (root.HKCSFX.haptic) root.HKCSFX.haptic(isGroupTen ? 'success' : 'light');
            return;
          }
        } catch (eFx) {}
        sfx('pop');
      }

      function addDoneCnt() {
        var c = 0;
        for (var i = 0; i < addDone.length; i++) if (addDone[i]) c++;
        return c;
      }

      function checkAddMission() {
        var m = addMissions[amIdx];
        if (addDone[amIdx]) return null;
        var needCur = 10 - m10A;
        var okHit = false;
        if (m.mode === 'make10' && addMode === 'make10' && moved >= needCur && m10A === m.a && m10B === m.b) okHit = true;
        else if (m.mode === 'break10' && addMode === 'break10' && subA === m.subA && subB === m.subB && crossed === m.subB) okHit = true;
        else if (m.mode === 'family' && addMode === 'family' && Object.keys(famTapped).length >= m.needTaps) okHit = true;
        if (okHit) {
          addDone[amIdx] = true;
          var dc = addDoneCnt();
          return {
            sfxName: dc === addMissions.length ? 'celebrate' : 'correct',
            speakMsg: dc === addMissions.length
              ? t('太棒了！你完成了全部 4 個加減法實驗任務，成為小一速算小達人！', '太棒了！你完成了全部 4 个加减法实验任务，成为小一速算小达人！', 'Awesome! You cleared all 4 addition and subtraction lab missions!')
              : t('實驗任務完成！按「下一個任務」繼續挑戰！', '实验任务完成！按“下一个任务”继续挑战！', 'Mission complete! Tap Next Mission to keep going!')
          };
        }
        return null;
      }

      function ensureLabCss() {
        if (typeof document === 'undefined' || document.getElementById('tf102LabCss')) return;
        var st = document.createElement('style');
        st.id = 'tf102LabCss';
        st.textContent =
          '.tf102-dual{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:6px 0;align-items:start}' +
          '.tf102-dual.is-single{grid-template-columns:minmax(0,260px);justify-content:center}' +
          '.tf102-box{min-width:0}' +
          '.tf102-lbl{font-size:0.74rem;font-weight:900;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
          '.tf102-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;padding:5px;background:#fff;border:2.5px solid #143a57;border-radius:12px}' +
          '.tf102-grid.is-full10{border-color:#2e8b57;background:#f4fbf6}' +
          '.tf102-cell{aspect-ratio:1/1;min-height:28px;border:1.5px solid #cfd8dc;border-radius:7px;background:#f9fdfb;display:flex;align-items:center;justify-content:center;padding:0;position:relative}' +
          '.tf102-cell.is-target{background:#fff8e1;border:2px dashed #ffb300;cursor:pointer}' +
          '.tf102-cell.is-tap{cursor:pointer}' +
          '.tf102-cell.is-tap:active,.tf102-cell.is-target:active{transform:scale(0.92)}' +
          '.tf102-dot{width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform 0.16s ease}' +
          '.tf102-dot.is-green{background:#2e8b57;box-shadow:inset 0 -2px 0 #1b5e20}' +
          '.tf102-dot.is-gold{background:#ffb300;box-shadow:inset 0 -2px 0 #c78600}' +
          '.tf102-dot.is-moved{background:#ffb300;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #ef6c00,inset 0 -2px 0 #c78600;animation:tfPop 0.24s ease-out}' +
          '.tf102-dot.is-cross{background:#ffebee;border:2px dashed #e53935;color:#c62828;font-weight:900;font-size:0.9rem;line-height:1}' +
          '@keyframes tfPop{0%{transform:scale(0.45)}70%{transform:scale(1.16)}100%{transform:scale(1)}}' +
          '.tf102-custom{background:#f4f9fd;border:1.5px solid #bddbf2;border-radius:12px;padding:7px 10px;margin:4px 0 6px;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:0.84rem;font-weight:900;color:#143a57}' +
          '.tf102-step{min-width:34px;min-height:34px;border-radius:9px;border:1.5px solid #9cccf0;background:#fff;color:#143a57;font-size:1rem;font-weight:900;cursor:pointer}' +
          '@media (min-width:520px){.tf102-dual{gap:12px;margin:8px 0}.tf102-grid{gap:4px;padding:7px;border-width:3px;border-radius:14px}.tf102-cell{min-height:42px;border-radius:9px}.tf102-lbl{font-size:0.82rem}.tf102-dot.is-cross{font-size:1.15rem}}';
        document.head.appendChild(st);
      }
      ensureLabCss();

      function renderFamBond(tot, a, b) {
        return '<svg viewBox="0 0 220 116" width="200" height="106" role="img" aria-label="Fact Family Bond" style="display:block;margin:2px auto">' +
          '<line x1="94" y1="42" x2="62" y2="76" stroke="#52667a" stroke-width="3.2" stroke-linecap="round"/>' +
          '<line x1="126" y1="42" x2="158" y2="76" stroke="#52667a" stroke-width="3.2" stroke-linecap="round"/>' +
          '<circle cx="110" cy="26" r="22" fill="#e8f5e9" stroke="#2e8b57" stroke-width="3"/>' +
          '<text x="110" y="33" text-anchor="middle" font-size="20" font-weight="900" fill="#143a57">' + tot + '</text>' +
          '<circle cx="54" cy="92" r="20" fill="#e3f2fd" stroke="#1e88e5" stroke-width="3"/>' +
          '<text x="54" y="99" text-anchor="middle" font-size="19" font-weight="900" fill="#1565c0">' + a + '</text>' +
          '<circle cx="166" cy="92" r="20" fill="#fff8e1" stroke="#ef6c00" stroke-width="3"/>' +
          '<text x="166" y="99" text-anchor="middle" font-size="19" font-weight="900" fill="#bf360c">' + b + '</text>' +
          '<text x="110" y="95" text-anchor="middle" font-size="10.5" font-weight="800" fill="#52667a">' + t('四兄弟', '四兄弟', 'Family') + '</text>' +
          '</svg>';
      }

      function paintAdd() {
        var missionEvent = checkAddMission();
        var m = addMissions[amIdx];
        var dc = addDoneCnt();
        var html = '<div style="text-align:center">';

        // Mission bar (compact so iPhone SE keeps CTA above fold)
        html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:#eef8f1;border:1.5px solid #b9dfc5;border-radius:12px;padding:6px 10px;margin-bottom:7px;text-align:left">';
        html += '<div style="font-size:0.82rem;font-weight:900;color:#143a57;line-height:1.32">' +
          (addDone[amIdx] ? '✅ ' : '🎯 ') + t('任務 ' + (amIdx + 1) + '/4：', '任务 ' + (amIdx + 1) + '/4：', 'Mission ' + (amIdx + 1) + '/4: ') + m.text + '</div>';
        html += '<span data-testid="tf-mission-progress" style="flex-shrink:0;background:#143a57;color:#ffe082;font-weight:900;font-size:0.78rem;padding:3px 8px;border-radius:999px">★ ' + dc + '/4</span>';
        html += '</div>';

        if (dc === addMissions.length) {
          html += '<div style="background:#fff8e1;border:2px solid #ffb300;border-radius:12px;padding:5px 9px;margin-bottom:7px;font-weight:900;font-size:0.84rem;color:#795548">🏅 ' +
            t('全數 4 項完成！湊十、破十與加減四兄弟全部上手！', '全数 4 项完成！凑十、破十与加减四兄弟全部上手！', 'All 4 missions cleared! Make-10, Break-10 & Fact Families mastered!') + '</div>';
        }

        // 3-Mode Tabs
        var aTabs = [
          { id: 'make10', lbl: t('✨ 一鍵湊十', '✨ 一键凑十', '✨ Make-10') },
          { id: 'break10', lbl: t('✂️ 破十減法', '✂️ 破十减法', '✂️ Break-10') },
          { id: 'family', lbl: t('👨‍👩‍👧‍👦 四兄弟', '👨‍👩‍👧‍👦 四兄弟', '👨‍👩‍👧‍👦 Family') }
        ];
        html += '<div role="tablist" style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:7px">';
        for (var ti = 0; ti < aTabs.length; ti++) {
          var isAct = aTabs[ti].id === addMode;
          html += '<button type="button" class="tf-amode-tab" data-mode="' + aTabs[ti].id + '" data-testid="tf-tab-' + aTabs[ti].id + '" style="min-height:40px;border-radius:11px;font-family:inherit;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
            (isAct ? '#2e8b57' : '#cde2d3') + ';background:' + (isAct ? '#2e8b57' : '#fff') + ';color:' + (isAct ? '#fff' : '#143a57') + '">' + aTabs[ti].lbl + '</button>';
        }
        html += '</div>';

        if (addMode === 'make10') {
          var need = 10 - m10A;
          var bridged = moved >= need;
          var restNow = m10B - moved;
          var restFinal = m10B - need;
          var tot = m10A + m10B;
          html += '<div style="display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin-bottom:5px">';
          for (var pi = 0; pi < m10Pairs.length; pi++) {
            var pa = m10Pairs[pi][0], pb = m10Pairs[pi][1];
            var sel = (!showCustom && pa === m10A && pb === m10B);
            html += '<button type="button" class="tf-m10-pre" data-a="' + pa + '" data-b="' + pb + '" style="min-height:34px;padding:0 9px;border-radius:9px;font-weight:900;font-size:0.84rem;cursor:pointer;border:2px solid ' +
              (sel ? '#1e88e5' : '#cfd8dc') + ';background:' + (sel ? '#1e88e5' : '#fff') + ';color:' + (sel ? '#fff' : '#143a57') + '">' + pa + '+' + pb + '</button>';
          }
          html += '<button type="button" id="tfCustomToggle" data-testid="tf-custom-toggle" style="min-height:34px;padding:0 9px;border-radius:9px;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
            (showCustom ? '#ef6c00' : '#ffd54f') + ';background:' + (showCustom ? '#ef6c00' : '#fff8e1') + ';color:' + (showCustom ? '#fff' : '#7a4f00') + '">✏️ ' + t('自訂', '自订', 'Custom') + '</button>';
          html += '</div>';

          if (showCustom) {
            html += '<div class="tf102-custom" data-testid="tf-custom-panel">' +
              '<span>' + t('功課算式：', '功课算式：', 'Homework: ') + '</span>' +
              '<button type="button" class="tf102-step" id="tfCustADn" aria-label="Decrease first">−</button>' +
              '<span data-testid="tf-cust-a">' + m10A + '</span>' +
              '<button type="button" class="tf102-step" id="tfCustAUp" aria-label="Increase first">+</button>' +
              '<span>+</span>' +
              '<button type="button" class="tf102-step" id="tfCustBDn" aria-label="Decrease second">−</button>' +
              '<span data-testid="tf-cust-b">' + m10B + '</span>' +
              '<button type="button" class="tf102-step" id="tfCustBUp" aria-label="Increase second">+</button>' +
              '</div>';
          }

          // True side-by-side dual ten-frames on ALL viewports (SE + iPad) with direct tap-to-move beans
          html += '<div class="tf102-dual" data-testid="tf-dual-frames">';
          for (var f = 0; f < 2; f++) {
            var leftNow = m10A + moved;
            var leftRem = 10 - leftNow;
            var fTag = f === 0
              ? (bridged ? t('左框：滿 10 顆！', '左框：满 10 颗！', 'Left: Full 10!') : t('左框：' + leftNow + ' 顆（差 ' + leftRem + '）', '左框：' + leftNow + ' 颗（差 ' + leftRem + '）', 'Left: ' + leftNow + ' (need ' + leftRem + ')'))
              : (bridged ? t('右框：剩 ' + restFinal + ' 顆', '右框：剩 ' + restFinal + ' 颗', 'Right: ' + restFinal + ' left') : t('右框：' + restNow + ' 顆金豆', '右框：' + restNow + ' 颗金豆', 'Right: ' + restNow + ' gold'));
            html += '<div class="tf102-box" data-tf-frame="' + f + '"><div class="tf102-lbl" style="color:' + (bridged && f === 0 ? '#2e8b57' : '#4b6578') + '">' + fTag + '</div>';
            html += '<div class="tf102-grid' + (bridged && f === 0 ? ' is-full10' : '') + '">';
            for (var i = 0; i < 10; i++) {
              var dot = '', cls = 'tf102-cell', act = '';
              if (f === 0) {
                if (i < m10A) {
                  dot = '<span class="tf102-dot is-green"></span>';
                } else if (i < m10A + moved) {
                  dot = '<span class="tf102-dot is-moved"></span>';
                  cls += ' is-tap';
                  act = ' data-tf-act="unmove"';
                } else {
                  cls += ' is-target';
                  act = ' data-tf-act="move"';
                }
              } else {
                if (i < restNow) {
                  dot = '<span class="tf102-dot is-gold"></span>';
                  if (!bridged) { cls += ' is-tap'; act = ' data-tf-act="move"'; }
                }
              }
              html += '<button type="button" class="' + cls + '"' + act + ' aria-label="' + (f === 0 ? 'Left frame slot ' : 'Right frame slot ') + (i + 1) + '">' + dot + '</button>';
            }
            html += '</div></div>';
          }
          html += '</div>';

          var readoutMsg = bridged
            ? (m10A + ' + ' + m10B + ' → <span style="color:#2e8b57">(' + m10A + ' + ' + need + ')</span> + ' + restFinal + ' = 10 + ' + restFinal + ' = <span style="color:#e65100;font-size:1.25rem">' + tot + '</span>')
            : (moved > 0
              ? (t('已搬進 ' + moved + ' 顆 → 左框 ' + (m10A + moved) + ' 顆，再點 ' + (need - moved) + ' 顆湊滿 10！', '已搬进 ' + moved + ' 颗 → 左框 ' + (m10A + moved) + ' 颗，再点 ' + (need - moved) + ' 颗凑满 10！', 'Moved ' + moved + ' → Left has ' + (m10A + moved) + ', tap ' + (need - moved) + ' more to make 10!'))
              : (m10A + ' + ' + m10B + ' = ? <small style="display:block;font-size:0.78rem;color:#4b6578;margin-top:2px">' + t('👆 直接點右框金豆，或按下方搬 ' + need + ' 顆進左框湊滿 10！', '👆 直接点右框金豆，或按下方搬 ' + need + ' 颗进左框凑满 10！', '👆 Tap right gold beans or press below to move ' + need + ' to make 10!') + '</small>'));
          html += '<div data-testid="tf-readout" style="margin:5px 0;padding:6px 10px;border-radius:11px;font-weight:900;background:' + (bridged ? '#e8f5e9' : '#f0f7fb') + ';color:#143a57;font-size:0.98rem">' + readoutMsg + '</div>';

          html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-top:6px">';
          html += '<button type="button" class="ks1-btn ' + (bridged ? 'ks1-btn-soft' : 'ks1-btn-gold') + '" id="tfBridgeBtn" data-testid="tf-bridge-btn" style="min-height:46px">' +
            (bridged ? t('↩ 還原拆開', '↩ 还原拆开', '↩ Split Back') : t('✨ 搬豆湊十！', '✨ 搬豆凑十！', '✨ Move to Make 10!')) + '</button>';
          html += '<button type="button" class="ks1-btn ks1-btn-sky" id="tfNextM" style="min-height:46px">' + t('下一個任務 →', '下一个任务 →', 'Next Mission →') + '</button>';
          html += '</div>';
        } else if (addMode === 'break10') {
          var isTeen = subA > 10;
          var framesB = isTeen ? 2 : 1;
          var remNow = subA - crossed;
          html += '<div style="display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin-bottom:5px">';
          for (var si = 0; si < subPairs.length; si++) {
            var sa = subPairs[si][0], sb = subPairs[si][1];
            var selS = (!showCustom && sa === subA && sb === subB);
            html += '<button type="button" class="tf-sub-pre" data-a="' + sa + '" data-b="' + sb + '" style="min-height:34px;padding:0 8px;border-radius:9px;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
              (selS ? '#e53935' : '#cfd8dc') + ';background:' + (selS ? '#e53935' : '#fff') + ';color:' + (selS ? '#fff' : '#143a57') + '">' + sa + '−' + sb + '</button>';
          }
          html += '<button type="button" id="tfCustomToggle" data-testid="tf-custom-toggle" style="min-height:34px;padding:0 9px;border-radius:9px;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
            (showCustom ? '#ef6c00' : '#ffd54f') + ';background:' + (showCustom ? '#ef6c00' : '#fff8e1') + ';color:' + (showCustom ? '#fff' : '#7a4f00') + '">✏️ ' + t('自訂', '自订', 'Custom') + '</button>';
          html += '</div>';

          if (showCustom) {
            html += '<div class="tf102-custom" data-testid="tf-custom-panel">' +
              '<span>' + t('功課減數：', '功课减数：', 'Homework: ') + '</span>' +
              '<button type="button" class="tf102-step" id="tfSubADn" aria-label="Decrease minuend">−</button>' +
              '<span data-testid="tf-sub-cust-a">' + subA + '</span>' +
              '<button type="button" class="tf102-step" id="tfSubAUp" aria-label="Increase minuend">+</button>' +
              '<span>−</span>' +
              '<button type="button" class="tf102-step" id="tfSubBDn" aria-label="Decrease subtrahend">−</button>' +
              '<span data-testid="tf-sub-cust-b">' + subB + '</span>' +
              '<button type="button" class="tf102-step" id="tfSubBUp" aria-label="Increase subtrahend">+</button>' +
              '</div>';
          }

          html += '<div class="tf102-dual' + (framesB === 1 ? ' is-single' : '') + '" data-testid="tf-dual-frames">';
          for (var fb = 0; fb < framesB; fb++) {
            var bTag = framesB === 2
              ? (fb === 0 ? t('左框：滿 10 劃走 ' + crossed + ' 顆', '左框：满 10 划走 ' + crossed + ' 颗', 'Left: Cross ' + crossed + ' of 10') : t('右框：保留 ' + (subA - 10) + ' 顆金豆', '右框：保留 ' + (subA - 10) + ' 颗金豆', 'Right: Keep ' + (subA - 10) + ' gold'))
              : t('十格陣：原有 ' + subA + ' 顆', '十格阵：原有 ' + subA + ' 颗', 'Ten-Frame: ' + subA + ' counters');
            html += '<div class="tf102-box" data-tf-frame="' + fb + '"><div class="tf102-lbl" style="color:' + (fb === 0 ? '#c62828' : '#4b6578') + '">' + bTag + '</div>';
            html += '<div class="tf102-grid">';
            for (var ib = 0; ib < 10; ib++) {
              var idxB = fb * 10 + ib;
              var dotB = '', clsB = 'tf102-cell', actB = '';
              if (idxB < subA) {
                var isX = isTeen ? (idxB >= (10 - crossed) && idxB < 10) : (idxB >= (subA - crossed) && idxB < subA);
                if (isX) {
                  dotB = '<span class="tf102-dot is-cross">✕</span>';
                  clsB += ' is-tap';
                  actB = ' data-tf-act="uncross"';
                } else if (isTeen && idxB >= 10) {
                  dotB = '<span class="tf102-dot is-gold"></span>';
                } else {
                  dotB = '<span class="tf102-dot is-green"></span>';
                  if (crossed < subB) { clsB += ' is-tap'; actB = ' data-tf-act="cross"'; }
                }
              }
              html += '<button type="button" class="' + clsB + '"' + actB + ' aria-label="Break-10 slot ' + (idxB + 1) + '">' + dotB + '</button>';
            }
            html += '</div></div>';
          }
          html += '</div>';

          var bMsg = (crossed === subB)
            ? (isTeen
              ? (subA + ' − ' + subB + ' = (10 − ' + subB + ') + ' + (subA - 10) + ' = ' + (10 - subB) + ' + ' + (subA - 10) + ' = <span style="color:#2e8b57;font-size:1.25rem">' + remNow + '</span>')
              : (subA + ' − ' + subB + ' = <span style="color:#2e8b57;font-size:1.25rem">' + remNow + '</span>'))
            : t('👆 點左框綠豆或按掣劃走：已劃 ' + crossed + ' / ' + subB + ' 顆 · 現剩 ' + remNow + ' 顆', '👆 点左框绿豆或按掣划走：已划 ' + crossed + ' / ' + subB + ' 颗 · 现剩 ' + remNow + ' 颗', '👆 Tap left beans to cross out: ' + crossed + ' / ' + subB + ' · ' + remNow + ' left');
          html += '<div data-testid="tf-readout" style="margin:5px 0;padding:6px 10px;border-radius:11px;font-weight:900;background:' + (crossed === subB ? '#e8f5e9' : '#fff8e1') + ';color:#143a57;font-size:0.94rem">' + bMsg + '</div>';

          html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px">';
          html += '<button type="button" class="ks1-btn ks1-btn-primary" id="tfCrossOne" style="min-height:44px">✂️ ' + t('劃走 1 顆', '划走 1 颗', 'Cross 1') + '</button>';
          html += '<button type="button" class="ks1-btn ks1-btn-gold" id="tfCrossAll" data-testid="tf-cross-all" style="min-height:44px">⚡ ' + t('一次劃走 ' + subB + ' 顆', '一次划走 ' + subB + ' 颗', 'Cross All ' + subB) + '</button>';
          html += '<button type="button" class="ks1-btn ks1-btn-soft" id="tfResetSub" style="min-height:44px">' + t('重設', '重设', 'Reset') + '</button>';
          html += '<button type="button" class="ks1-btn ks1-btn-sky" id="tfNextM" style="min-height:44px">' + t('下一個任務 →', '下一个任务 →', 'Next Mission →') + '</button>';
          html += '</div>';
        } else {
          var fa = famA, fb2 = famB, ft = fa + fb2;
          html += '<div style="display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin-bottom:5px">';
          for (var fi2 = 0; fi2 < famSets.length; fi2++) {
            var sRow = famSets[fi2];
            var selF = (!showCustom && fi2 === famIdx && fa === sRow[0] && fb2 === sRow[1]);
            html += '<button type="button" class="tf-fam-pre" data-fi="' + fi2 + '" style="min-height:34px;padding:0 8px;border-radius:9px;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
              (selF ? '#2e8b57' : '#cfd8dc') + ';background:' + (selF ? '#2e8b57' : '#fff') + ';color:' + (selF ? '#fff' : '#143a57') + '">' + sRow[0] + '·' + sRow[1] + '·' + sRow[2] + '</button>';
          }
          html += '<button type="button" id="tfCustomToggle" data-testid="tf-custom-toggle" style="min-height:34px;padding:0 9px;border-radius:9px;font-weight:900;font-size:0.82rem;cursor:pointer;border:2px solid ' +
            (showCustom ? '#ef6c00' : '#ffd54f') + ';background:' + (showCustom ? '#ef6c00' : '#fff8e1') + ';color:' + (showCustom ? '#fff' : '#7a4f00') + '">✏️ ' + t('自訂', '自订', 'Custom') + '</button>';
          html += '</div>';

          if (showCustom) {
            html += '<div class="tf102-custom" data-testid="tf-custom-panel">' +
              '<span>' + t('自訂家族：', '自订家族：', 'Custom: ') + '</span>' +
              '<button type="button" class="tf102-step" id="tfFamADn" aria-label="Decrease part A">−</button>' +
              '<span>' + fa + '</span>' +
              '<button type="button" class="tf102-step" id="tfFamAUp" aria-label="Increase part A">+</button>' +
              '<span>+</span>' +
              '<button type="button" class="tf102-step" id="tfFamBDn" aria-label="Decrease part B">−</button>' +
              '<span>' + fb2 + '</span>' +
              '<button type="button" class="tf102-step" id="tfFamBUp" aria-label="Increase part B">+</button>' +
              '<span>= ' + ft + '</span></div>';
          }

          html += renderFamBond(ft, fa, fb2);
          var eqs = [
            { id: 'e1', txt: fa + ' + ' + fb2 + ' = ' + ft, kind: 'add' },
            { id: 'e2', txt: fb2 + ' + ' + fa + ' = ' + ft, kind: 'add' },
            { id: 'e3', txt: ft + ' − ' + fa + ' = ' + fb2, kind: 'sub' },
            { id: 'e4', txt: ft + ' − ' + fb2 + ' = ' + fa, kind: 'sub' }
          ];
          html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:6px 0">';
          for (var ei = 0; ei < eqs.length; ei++) {
            var eq = eqs[ei];
            var hit = !!famTapped[fa + '_' + fb2 + '_' + eq.id];
            var bgE = hit ? (eq.kind === 'add' ? '#e8f5e9' : '#fff3e0') : '#fff';
            var bdE = eq.kind === 'add' ? '#2e8b57' : '#ef6c00';
            html += '<button type="button" class="tf-fam-eq" data-eid="' + eq.id + '" data-txt="' + eq.txt + '" style="min-height:50px;border-radius:13px;border:2.5px solid ' + bdE + ';background:' + bgE + ';color:#143a57;font-size:1.1rem;font-weight:900;cursor:pointer">' +
              (hit ? '✓ ' : '🔊 ') + eq.txt + '</button>';
          }
          html += '</div>';
          html += '<div style="display:flex;justify-content:center;gap:8px;margin-top:6px">' +
            '<button type="button" class="ks1-btn ks1-btn-sky" id="tfNextM" style="min-height:44px">' + t('下一個任務 →', '下一个任务 →', 'Next Mission →') + '</button></div>';
        }
        html += '</div>';
        host.innerHTML = html;
        if (missionEvent) {
          sfx(missionEvent.sfxName);
          speak(missionEvent.speakMsg, false);
        }

        // Wire 1N2 Lab events
        host.querySelectorAll('.tf-amode-tab').forEach(function (tb) {
          tb.onclick = function () { addMode = tb.getAttribute('data-mode'); showCustom = false; paintAdd(); };
        });
        var ct = host.querySelector('#tfCustomToggle');
        if (ct) ct.onclick = function () { showCustom = !showCustom; paintAdd(); };

        host.querySelectorAll('.tf-m10-pre').forEach(function (pb2) {
          pb2.onclick = function () {
            m10A = parseInt(pb2.getAttribute('data-a'), 10);
            m10B = parseInt(pb2.getAttribute('data-b'), 10);
            moved = 0; showCustom = false;
            paintAdd();
          };
        });
        var cad = host.querySelector('#tfCustADn'); if (cad) cad.onclick = function () { m10A = Math.max(5, m10A - 1); m10B = Math.max(10 - m10A + 1, Math.min(9, m10B)); moved = 0; paintAdd(); };
        var cau = host.querySelector('#tfCustAUp'); if (cau) cau.onclick = function () { m10A = Math.min(9, m10A + 1); m10B = Math.max(10 - m10A + 1, Math.min(9, m10B)); moved = 0; paintAdd(); };
        var cbd = host.querySelector('#tfCustBDn'); if (cbd) cbd.onclick = function () { m10B = Math.max(10 - m10A + 1, m10B - 1); moved = 0; paintAdd(); };
        var cbu = host.querySelector('#tfCustBUp'); if (cbu) cbu.onclick = function () { m10B = Math.min(9, m10B + 1); moved = 0; paintAdd(); };

        host.querySelectorAll('[data-tf-act="move"]').forEach(function (btnM) {
          btnM.onclick = function () {
            var needNow = 10 - m10A;
            if (moved < needNow) {
              moved++;
              playCountStep(m10A + moved, moved >= needNow);
              paintAdd();
            }
          };
        });
        host.querySelectorAll('[data-tf-act="unmove"]').forEach(function (btnU) {
          btnU.onclick = function () {
            if (moved > 0) {
              moved--;
              playCountStep(Math.max(1, m10A + moved), false);
              paintAdd();
            }
          };
        });
        var br = host.querySelector('#tfBridgeBtn');
        if (br) br.onclick = function () {
          var needNow = 10 - m10A;
          if (moved >= needNow) {
            moved = 0;
            playCountStep(1, false);
          } else {
            moved = needNow;
            playCountStep(10, true);
          }
          paintAdd();
        };

        host.querySelectorAll('.tf-sub-pre').forEach(function (sb2) {
          sb2.onclick = function () {
            subA = parseInt(sb2.getAttribute('data-a'), 10);
            subB = parseInt(sb2.getAttribute('data-b'), 10);
            crossed = 0; showCustom = false;
            paintAdd();
          };
        });
        var sad = host.querySelector('#tfSubADn'); if (sad) sad.onclick = function () { subA = Math.max(11, subA - 1); subB = Math.max(subA - 9, Math.min(9, subB)); crossed = 0; paintAdd(); };
        var sau = host.querySelector('#tfSubAUp'); if (sau) sau.onclick = function () { subA = Math.min(18, subA + 1); subB = Math.max(subA - 9, Math.min(9, subB)); crossed = 0; paintAdd(); };
        var sbd = host.querySelector('#tfSubBDn'); if (sbd) sbd.onclick = function () { subB = Math.max(subA - 9, subB - 1); crossed = 0; paintAdd(); };
        var sbu = host.querySelector('#tfSubBUp'); if (sbu) sbu.onclick = function () { subB = Math.min(9, subB + 1); crossed = 0; paintAdd(); };

        host.querySelectorAll('[data-tf-act="cross"]').forEach(function (btnC) {
          btnC.onclick = function () {
            if (crossed < subB) {
              crossed++;
              playCountStep(crossed, crossed >= subB);
              paintAdd();
            }
          };
        });
        host.querySelectorAll('[data-tf-act="uncross"]').forEach(function (btnUc) {
          btnUc.onclick = function () {
            if (crossed > 0) {
              crossed--;
              playCountStep(Math.max(1, crossed), false);
              paintAdd();
            }
          };
        });
        var co = host.querySelector('#tfCrossOne');
        if (co) co.onclick = function () {
          if (crossed < subB) {
            crossed++;
            playCountStep(crossed, crossed >= subB);
            paintAdd();
          }
        };
        var ca = host.querySelector('#tfCrossAll');
        if (ca) ca.onclick = function () {
          crossed = subB;
          playCountStep(subB, true);
          paintAdd();
        };
        var rs = host.querySelector('#tfResetSub');
        if (rs) rs.onclick = function () { crossed = 0; playCountStep(1, false); paintAdd(); };

        host.querySelectorAll('.tf-fam-pre').forEach(function (fp) {
          fp.onclick = function () {
            famIdx = parseInt(fp.getAttribute('data-fi'), 10) || 0;
            famA = famSets[famIdx][0];
            famB = famSets[famIdx][1];
            showCustom = false;
            paintAdd();
          };
        });
        var fad = host.querySelector('#tfFamADn'); if (fad) fad.onclick = function () { famA = Math.max(2, famA - 1); paintAdd(); };
        var fau = host.querySelector('#tfFamAUp'); if (fau) fau.onclick = function () { famA = Math.min(9, famA + 1); paintAdd(); };
        var fbd = host.querySelector('#tfFamBDn'); if (fbd) fbd.onclick = function () { famB = Math.max(2, famB - 1); paintAdd(); };
        var fbu = host.querySelector('#tfFamBUp'); if (fbu) fbu.onclick = function () { famB = Math.min(9, famB + 1); paintAdd(); };

        host.querySelectorAll('.tf-fam-eq').forEach(function (fe) {
          fe.onclick = function () {
            famTapped[fa + '_' + fb2 + '_' + fe.getAttribute('data-eid')] = true;
            var txt = fe.getAttribute('data-txt') || '';
            playCountStep(Object.keys(famTapped).length, false);
            speak(txt.replace('−', t('減', '减', ' minus ')).replace('+', t('加', '加', ' plus ')).replace('=', t('等於', '等于', ' equals ')), false);
            paintAdd();
          };
        });
        var nm = host.querySelector('#tfNextM');
        if (nm) nm.onclick = function () {
          amIdx = (amIdx + 1) % addMissions.length;
          var nextM = addMissions[amIdx];
          addMode = nextM.mode; showCustom = false;
          if (nextM.mode === 'make10') { m10A = nextM.a; m10B = nextM.b; moved = 0; }
          else if (nextM.mode === 'break10') { subA = nextM.subA; subB = nextM.subB; crossed = 0; }
          paintAdd();
          speak(nextM.text, false);
        };
      }
      paintAdd();
      speak(addMissions[0].text, false);
      return;
    }

    /* ── 1N1 3-Mode Ten-Frame Number Sense Lab ── */
    var missions = [
      {
        mode: 'count', target: 14,
        text: t('在「滿五滿十」模式放入 14 顆豆豆（1 個滿十格再加 4 顆）！', '在“满五满十”模式放入 14 颗豆豆（1 个满十格再加 4 颗）！', 'In Count mode, place 14 counters (1 full ten-frame plus 4)!')
      },
      {
        mode: 'pair', target: 9,
        text: t('切到「單雙配對」模式，放 9 顆豆豆看看哪 1 顆找不到拍檔！', '切到“单双配对”模式，放 9 颗豆豆看看哪 1 颗找不到拍档！', 'In Pair-Up mode, place 9 counters and spot the 1 lonely odd dot!')
      },
      {
        mode: 'pair', target: 16,
        text: t('在「單雙配對」模式放 16 顆豆豆，看看能不能全部兩兩成對！', '在“单双配对”模式放 16 颗豆豆，看看能不能全部两两成对！', 'In Pair-Up mode, place 16 counters — can they all pair up evenly?')
      },
      {
        mode: 'bond', targetTotal: 10, needSplits: 2,
        text: t('切到「分合實驗台」把 10 分成兩堆，找出至少 2 組「10 的好朋友」！', '切到“分合实验台”把 10 分成两堆，找出至少 2 组“10 的好朋友”！', 'In Number Bonds mode, split 10 into at least 2 different pairs!')
      }
    ];

    var mode = 'count'; // 'count' | 'pair' | 'bond'
    var mIdx = 0;
    var doneFlags = [false, false, false, false];
    var countVal = 0;
    var bondTotal = 10;
    var bondLeft = 4;
    var discovered = { '8': [], '10': [], '12': [], '15': [] };

    function recordSplit(tot, a) {
      var b = tot - a;
      if (a <= 0 || b <= 0) return;
      var k = String(tot);
      if (!discovered[k]) discovered[k] = [];
      var label = a + ' + ' + b;
      if (discovered[k].indexOf(label) < 0) discovered[k].push(label);
    }

    function doneCount() {
      var c = 0;
      for (var i = 0; i < doneFlags.length; i++) if (doneFlags[i]) c++;
      return c;
    }

    function checkMission() {
      var m = missions[mIdx];
      if (doneFlags[mIdx]) return;
      var hit = false;
      if (m.mode === 'count' && mode === 'count' && countVal === m.target) hit = true;
      else if (m.mode === 'pair' && mode === 'pair' && countVal === m.target) hit = true;
      else if (m.mode === 'bond' && mode === 'bond' && bondTotal === m.targetTotal && (discovered[String(m.targetTotal)] || []).length >= m.needSplits) hit = true;
      if (hit) {
        doneFlags[mIdx] = true;
        var dc = doneCount();
        sfx(dc === missions.length ? 'celebrate' : 'correct');
        speak(dc === missions.length
          ? t('太棒了！你完成了全部 4 個數感實驗任務，成為小一數感小博士！', '太棒了！你完成了全部 4 个数感实验任务，成为小一数感小博士！', 'Amazing! You completed all 4 number sense lab missions!')
          : t('任務完成！做得非常棒，試試挑戰下一個任務！', '任务完成！做得非常棒，试试挑战下一个任务！', 'Mission complete! Awesome job — try the next mission!'),
          false);
      }
    }

    function renderBondSvg(tot, a, b) {
      return '<svg viewBox="0 0 220 118" width="212" height="114" role="img" aria-label="Number Bond" style="display:block;margin:6px auto">' +
        '<line x1="94" y1="42" x2="62" y2="76" stroke="#52667a" stroke-width="3.5" stroke-linecap="round"/>' +
        '<line x1="126" y1="42" x2="158" y2="76" stroke="#52667a" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="110" cy="26" r="22" fill="#e8f5e9" stroke="#2e8b57" stroke-width="3"/>' +
        '<text x="110" y="33" text-anchor="middle" font-size="20" font-weight="900" fill="#143a57">' + tot + '</text>' +
        '<circle cx="54" cy="92" r="21" fill="#e8f5e9" stroke="#2e8b57" stroke-width="3"/>' +
        '<text x="54" y="99" text-anchor="middle" font-size="20" font-weight="900" fill="#1b5e20">' + a + '</text>' +
        '<circle cx="166" cy="92" r="21" fill="#fff8e1" stroke="#ef6c00" stroke-width="3"/>' +
        '<text x="166" y="99" text-anchor="middle" font-size="20" font-weight="900" fill="#bf360c">' + b + '</text>' +
        '<text x="110" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#52667a">' + t('分合', '分合', 'Bond') + '</text>' +
        '</svg>';
    }

    function paint() {
      if (mode === 'bond') recordSplit(bondTotal, bondLeft);
      checkMission();

      var m = missions[mIdx];
      var dc = doneCount();
      var html = '<div style="text-align:center">';

      // Mission progress strip
      html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#eef8f1;border:1.5px solid #b9dfc5;border-radius:14px;padding:8px 12px;margin-bottom:10px;text-align:left">';
      html += '<div style="font-size:0.88rem;font-weight:900;color:#143a57;line-height:1.38">' +
        (doneFlags[mIdx] ? '✅ ' : '🎯 ') + t('任務 ' + (mIdx + 1) + '/4：', '任务 ' + (mIdx + 1) + '/4：', 'Mission ' + (mIdx + 1) + '/4: ') + m.text + '</div>';
      html += '<span data-testid="tf-mission-progress" style="flex-shrink:0;background:#143a57;color:#ffe082;font-weight:900;font-size:0.8rem;padding:4px 9px;border-radius:999px">★ ' + dc + '/4</span>';
      html += '</div>';

      if (dc === missions.length) {
        html += '<div style="background:#fff8e1;border:2px solid #ffb300;border-radius:14px;padding:7px 10px;margin-bottom:10px;font-weight:900;font-size:0.9rem;color:#795548">🏅 ' +
          t('全數 4 項完成！你已掌握 20 以內的數感！', '全数 4 项完成！你已掌握 20 以内的数感！', 'All 4 missions cleared! P1 Number Sense Master!') + '</div>';
      }

      // 3-Mode Switcher
      var tabs = [
        { id: 'count', lbl: t('🔢 滿五滿十', '🔢 满五满十', '🔢 Count 1–20') },
        { id: 'pair', lbl: t('👯 單雙配對', '👯 单双配对', '👯 Odd/Even') },
        { id: 'bond', lbl: t('🔀 分合實驗', '🔀 分合实验', '🔀 Bonds') }
      ];
      html += '<div role="tablist" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:12px">';
      for (var ti = 0; ti < tabs.length; ti++) {
        var active = tabs[ti].id === mode;
        html += '<button type="button" class="tf-mode-tab" data-mode="' + tabs[ti].id + '" data-testid="tf-tab-' + tabs[ti].id + '" style="min-height:44px;border-radius:12px;font-family:inherit;font-weight:900;font-size:0.86rem;cursor:pointer;border:2px solid ' +
          (active ? '#2e8b57' : '#cde2d3') + ';background:' + (active ? '#2e8b57' : '#fff') + ';color:' + (active ? '#fff' : '#143a57') + '">' + tabs[ti].lbl + '</button>';
      }
      html += '</div>';

      // Bond Mode Header (Total picker + live Number Bond SVG)
      if (mode === 'bond') {
        var totals = [8, 10, 12, 15];
        html += '<div style="display:flex;align-items:center;justify-content:center;gap:6px;margin-bottom:6px;flex-wrap:wrap">';
        html += '<span style="font-size:0.84rem;font-weight:900;color:#4b6578">' + t('選擇總數：', '选择总数：', 'Whole:') + '</span>';
        for (var bi = 0; bi < totals.length; bi++) {
          var tv = totals[bi];
          var isSel = tv === bondTotal;
          html += '<button type="button" class="tf-bond-tot" data-tot="' + tv + '" style="min-width:44px;min-height:38px;border-radius:10px;font-weight:900;font-size:0.95rem;cursor:pointer;border:2px solid ' +
            (isSel ? '#1e88e5' : '#cfd8dc') + ';background:' + (isSel ? '#1e88e5' : '#fff') + ';color:' + (isSel ? '#fff' : '#143a57') + '">' + tv + '</button>';
        }
        html += '</div>';
        html += renderBondSvg(bondTotal, bondLeft, bondTotal - bondLeft);
      }

      // Interactive Dual Ten-Frames
      var showFrames = (mode === 'bond' && bondTotal <= 10) ? 1 : 2;
      html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:8px 0">';
      for (var f = 0; f < showFrames; f++) {
        if (mode === 'pair') {
          // Vertical pair-wise grid (5 columns of 2-dot pair sleeves)
          html += '<div style="display:grid;grid-template-columns:repeat(5,50px);gap:5px;padding:8px;background:#fff;border:3px solid #143a57;border-radius:14px">';
          for (var pc = 0; pc < 5; pc++) {
            var topIdx = f * 10 + pc * 2;
            var botIdx = topIdx + 1;
            var paired = botIdx < countVal;
            var solo = !paired && topIdx < countVal;
            var sleeveBg = paired ? '#e8f5e9' : (solo ? '#fff8e1' : '#f9fdfb');
            var sleeveBd = paired ? '2px solid #2e8b57' : (solo ? '2px dashed #ef6c00' : '1.5px solid #cfd8dc');
            html += '<div style="display:flex;flex-direction:column;gap:4px;padding:3px;border-radius:11px;background:' + sleeveBg + ';border:' + sleeveBd + '">';
            var pairIndices = [topIdx, botIdx];
            for (var pr = 0; pr < 2; pr++) {
              var pidx = pairIndices[pr];
              var hasDot = pidx < countVal;
              var dotHtml = hasDot
                ? '<span style="width:28px;height:28px;border-radius:50%;background:' + (solo && pr === 0 ? '#ffb300' : '#2e8b57') + ';display:block;box-shadow:inset 0 -3px 0 ' + (solo && pr === 0 ? '#e65100' : '#1b5e20') + '"></span>'
                : '';
              html += '<button type="button" class="tf-cell" data-idx="' + pidx + '" style="width:40px;height:40px;border:none;border-radius:8px;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer">' + dotHtml + '</button>';
            }
            html += '</div>';
          }
          html += '</div>';
        } else {
          // Row-first five-wise / ten-wise grid
          html += '<div style="display:grid;grid-template-columns:repeat(5,46px);gap:4px;padding:7px;background:#fff;border:3px solid #143a57;border-radius:14px">';
          for (var i = 0; i < 10; i++) {
            var idx = f * 10 + i;
            var dot = '';
            if (mode === 'bond') {
              if (idx < bondLeft) dot = '<span style="width:30px;height:30px;border-radius:50%;background:#2e8b57;display:block;box-shadow:inset 0 -3px 0 #1b5e20"></span>';
              else if (idx < bondTotal) dot = '<span style="width:30px;height:30px;border-radius:50%;background:#ffb300;display:block;box-shadow:inset 0 -3px 0 #c78600"></span>';
            } else {
              if (idx < countVal) dot = '<span style="width:30px;height:30px;border-radius:50%;background:#2e8b57;display:block;box-shadow:inset 0 -3px 0 #1b5e20"></span>';
            }
            html += '<button type="button" class="tf-cell" data-idx="' + idx + '" style="width:46px;height:46px;border:1.5px solid #cfd8dc;border-radius:9px;background:#f9fdfb;display:flex;align-items:center;justify-content:center;cursor:pointer">' + dot + '</button>';
          }
          html += '</div>';
        }
      }
      html += '</div>';

      // Dynamic Educational Readout
      if (mode === 'count') {
        var wordLbl = t('讀作「' + ZH_WORDS[countVal] + '」', '读作“' + ZH_WORDS[countVal] + '”', 'Word: "' + EN_WORDS[countVal] + '"');
        var structLbl = countVal === 0 ? ''
          : (countVal <= 5 ? t('上排 ' + countVal + ' 顆', '上排 ' + countVal + ' 颗', countVal + ' in top row')
          : (countVal <= 10 ? ('5 + ' + (countVal - 5) + ' = ' + countVal)
          : ('10 + ' + (countVal - 10) + ' = ' + countVal)));
        html += '<div data-testid="tf-readout" style="margin:6px 0;font-weight:900;color:#143a57">' +
          '<div style="font-size:1.5rem"><span style="color:#2e8b57">' + countVal + '</span> <small style="font-size:0.95rem;color:#2f7fbf">' + wordLbl + '</small></div>' +
          (structLbl ? '<div style="font-size:0.86rem;color:#e65100;margin-top:2px">' + structLbl + '</div>' : '') + '</div>';
      } else if (mode === 'pair') {
        var pairs = Math.floor(countVal / 2);
        var isEven = countVal % 2 === 0;
        var pMsg = countVal === 0
          ? t('點選格子放入豆豆，觀察兩兩配對！', '点选格子放入豆豆，观察两两配对！', 'Tap cells to place counters and test pairs!')
          : (isEven
            ? t(countVal + ' 是雙數 · 剛好配成 ' + pairs + ' 對，沒剩下！', countVal + ' 是双数 · 刚好配成 ' + pairs + ' 对，没剩下！', countVal + ' is EVEN · ' + pairs + ' full pairs, none left!')
            : t(countVal + ' 是單數 · 配成 ' + pairs + ' 對，多出 1 顆孤單！', countVal + ' 是单数 · 配成 ' + pairs + ' 对，多出 1 颗孤单！', countVal + ' is ODD · ' + pairs + ' pairs + 1 lonely dot!'));
        html += '<div data-testid="tf-readout" style="margin:8px 0;padding:8px 12px;border-radius:12px;font-weight:900;font-size:0.98rem;background:' +
          (countVal === 0 ? '#f0f7fb' : (isEven ? '#e8f5e9' : '#fff8e1')) + ';color:' + (countVal === 0 ? '#4b6578' : (isEven ? '#1b5e20' : '#bf360c')) + '">' + pMsg + '</div>';
      } else {
        var found = discovered[String(bondTotal)] || [];
        html += '<div data-testid="tf-readout" style="font-size:1rem;font-weight:900;color:#143a57;margin:6px 0">' +
          bondTotal + ' = <span style="color:#2e8b57">' + bondLeft + '</span> + <span style="color:#e65100">' + (bondTotal - bondLeft) + '</span></div>';
        if (found.length) {
          html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:4px 0 8px">';
          for (var fi = 0; fi < found.length; fi++) {
            html += '<span style="background:#fff8e1;border:1.5px solid #ffd54f;border-radius:999px;padding:2px 9px;font-size:0.78rem;font-weight:900;color:#795548">' + bondTotal + ' = ' + found[fi] + '</span>';
          }
          html += '</div>';
        }
      }

      // Controls Row (100% trilingual, zero hardcoded CJK in EN!)
      html += '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px">';
      if (mode === 'count') {
        html += '<button type="button" class="ks1-btn ks1-btn-primary" id="tfPlus" style="min-height:46px">' + t('+1 顆', '+1 颗', '+1') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-gold" id="tfPlus5" style="min-height:46px">' + t('+5 滿排', '+5 满排', '+5 Row') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-soft" id="tfMinus" style="min-height:46px">' + t('−1 顆', '−1 颗', '−1') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-soft" id="tfClear" style="min-height:46px">' + t('清空', '清空', 'Clear') + '</button>';
      } else if (mode === 'pair') {
        html += '<button type="button" class="ks1-btn ks1-btn-primary" id="tfPlus" style="min-height:46px">' + t('+1 顆', '+1 颗', '+1') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-gold" id="tfPlus2" style="min-height:46px">' + t('+1 對 (+2)', '+1 对 (+2)', '+1 Pair (+2)') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-soft" id="tfMinus" style="min-height:46px">' + t('−1 顆', '−1 颗', '−1') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-soft" id="tfClear" style="min-height:46px">' + t('清空', '清空', 'Clear') + '</button>';
      } else {
        html += '<button type="button" class="ks1-btn ks1-btn-primary" id="tfBondMinus" style="min-height:46px">' + t('🟢 綠 −1', '🟢 绿 −1', '🟢 Green −1') + '</button>';
        html += '<button type="button" class="ks1-btn ks1-btn-gold" id="tfBondPlus" style="min-height:46px">' + t('🟢 綠 +1', '🟢 绿 +1', '🟢 Green +1') + '</button>';
      }
      html += '<button type="button" class="ks1-btn ks1-btn-sky" id="tfNextM" style="min-height:46px">' + t('下一個任務 →', '下一个任务 →', 'Next Mission →') + '</button>';
      html += '</div></div>';
      host.innerHTML = html;

      // Wire events
      host.querySelectorAll('.tf-mode-tab').forEach(function (tabBtn) {
        tabBtn.onclick = function () {
          mode = tabBtn.getAttribute('data-mode');
          paint();
        };
      });
      host.querySelectorAll('.tf-bond-tot').forEach(function (tb) {
        tb.onclick = function () {
          bondTotal = parseInt(tb.getAttribute('data-tot'), 10) || 10;
          bondLeft = Math.floor(bondTotal / 2);
          paint();
        };
      });
      host.querySelectorAll('.tf-cell').forEach(function (btn) {
        btn.onclick = function () {
          var n = parseInt(btn.getAttribute('data-idx'), 10) + 1;
          if (mode === 'bond') {
            if (n >= 1 && n < bondTotal) { bondLeft = n; paint(); }
          } else {
            countVal = (n === countVal) ? n - 1 : n;
            paint();
          }
        };
      });
      var p1 = host.querySelector('#tfPlus'); if (p1) p1.onclick = function () { if (countVal < 20) { countVal++; paint(); } };
      var p5 = host.querySelector('#tfPlus5'); if (p5) p5.onclick = function () { countVal = Math.min(20, countVal + 5); paint(); };
      var p2 = host.querySelector('#tfPlus2'); if (p2) p2.onclick = function () { countVal = Math.min(20, countVal + 2); paint(); };
      var m1 = host.querySelector('#tfMinus'); if (m1) m1.onclick = function () { if (countVal > 0) { countVal--; paint(); } };
      var cl = host.querySelector('#tfClear'); if (cl) cl.onclick = function () { countVal = 0; paint(); };
      var bm = host.querySelector('#tfBondMinus'); if (bm) bm.onclick = function () { if (bondLeft > 1) { bondLeft--; paint(); } };
      var bp = host.querySelector('#tfBondPlus'); if (bp) bp.onclick = function () { if (bondLeft < bondTotal - 1) { bondLeft++; paint(); } };
      var nm = host.querySelector('#tfNextM');
      if (nm) nm.onclick = function () {
        mIdx = (mIdx + 1) % missions.length;
        mode = missions[mIdx].mode;
        if (mode === 'bond') { bondTotal = missions[mIdx].targetTotal || 10; bondLeft = 3; }
        else { countVal = 0; }
        paint();
        speak(missions[mIdx].text, false);
      };
    }

    paint();
    speak(missions[0].text, false);
  };
})(typeof window !== 'undefined' ? window : globalThis);
