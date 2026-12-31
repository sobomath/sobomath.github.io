/* checkup-code.js — Deterministic 4-Char Zero-PII Web->App Checkup Sync Code (Pure ES5)
 *
 * Encodes ONLY: grade (P1..P6) + 6-bit missed-question bitmask + 9-bit integrity checksum.
 * ZERO PII, ZERO child name, ZERO server, 100% offline deterministic round-trip.
 * Format: <grade 1..6><Crockford-Base32 × 3> (e.g. "6M9R").
 */
(function (root) {
  'use strict';

  var ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  var GRADE_LIST = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6'];
  var GRADE_UNITS = {
    P1: [102, 104, 106, 108, 110, 111],
    P2: [125, 123, 124, 128, 133, 135],
    P3: [144, 145, 146, 149, 152, 153],
    P4: [5, 6, 4, 9, 10, 11],
    P5: [16, 19, 21, 22, 23, 15],
    P6: [27, 30, 31, 34, 35, 41]
  };
  var STRAND_NAMES = {
    N: { tc: '數與計算', sc: '数与计算', en: 'Number' },
    M: { tc: '度量', sc: '度量', en: 'Measures' },
    S: { tc: '圖形與空間', sc: '图形与空间', en: 'Shape & Space' },
    D: { tc: '數據處理', sc: '数据处理', en: 'Data Handling' },
    A: { tc: '代數與方程', sc: '代数与方程', en: 'Algebra' }
  };
  var GRADE_STARTERS = {
    P1: { id: 101, code: '1N1', strand: 'N', tc: '20 以內的數', sc: '20 以内的数', en: 'Numbers within 20' },
    P2: { id: 121, code: '2N1', strand: 'N', tc: '三位數', sc: '三位数', en: '3-Digit Numbers' },
    P3: { id: 141, code: '3N1', strand: 'N', tc: '五位數', sc: '五位数', en: '5-Digit Numbers' },
    P4: { id: 1, code: '4N1', strand: 'N', tc: '三位數乘法', sc: '三位数乘法', en: '3-Digit Multiplication' },
    P5: { id: 15, code: '5N1', strand: 'N', tc: '多位數與近似值', sc: '多位数与近似值', en: 'Large Numbers & Rounding' },
    P6: { id: 27, code: '6N1', strand: 'N', tc: '小數除法', sc: '小数除法', en: 'Decimal Division' }
  };
  var GRADE_ITEMS = {
    P1: [
      { id: 102, code: '1N2', strand: 'N', tc: '基本加法和減法（湊十破十）', sc: '基本加法和减法（凑十破十）', en: 'Basic Addition & Subtraction' },
      { id: 104, code: '1N4', strand: 'N', tc: '加法和減法(一)（兩位數對齊）', sc: '加法和减法(一)（两位数对齐）', en: 'Addition & Subtraction (I)' },
      { id: 106, code: '1M2', strand: 'M', tc: '香港貨幣(一)（硬幣找續）', sc: '香港货币(一)（硬币找续）', en: 'Hong Kong Coins (I)' },
      { id: 108, code: '1M4', strand: 'M', tc: '時間(一)（時正與時半）', sc: '时间(一)（时正与时半）', en: 'Time (I) — Clock' },
      { id: 110, code: '1S2', strand: 'S', tc: '平面圖形（數邊與分類）', sc: '平面图形（数边与分类）', en: '2-D Shapes & Lines' },
      { id: 111, code: '1S3', strand: 'S', tc: '方向和位置(一)', sc: '方向和位置(一)', en: 'Direction & Position (I)' }
    ],
    P2: [
      { id: 125, code: '2N5', strand: 'N', tc: '加法和減法(三)（隔零連續退位）', sc: '加法和减法(三)（隔零连续退位）', en: 'Addition & Subtraction (III)' },
      { id: 123, code: '2N3', strand: 'N', tc: '基本乘法（乘數意義）', sc: '基本乘法（乘数意义）', en: 'Basic Multiplication' },
      { id: 124, code: '2N4', strand: 'N', tc: '四位數（中間有零讀法）', sc: '四位数（中间有零读法）', en: '4-Digit Numbers' },
      { id: 128, code: '2M2', strand: 'M', tc: '時間(二)（跨時計算）', sc: '时间(二)（跨时计算）', en: 'Time (II) — Hours & Minutes' },
      { id: 133, code: '2S3', strand: 'S', tc: '方向和位置(二)（面向南找左面）', sc: '方向和位置(二)（面向南找左面）', en: 'Four Compass Directions' },
      { id: 135, code: '2D1', strand: 'D', tc: '象形圖（比較相差）', sc: '象形图（比较相差）', en: 'Pictograms' }
    ],
    P3: [
      { id: 144, code: '3N4', strand: 'N', tc: '四則運算(一)（括號優先）', sc: '四则运算(一)（括号优先）', en: 'Four Operations (I)' },
      { id: 145, code: '3N5', strand: 'N', tc: '分數(一)（同分子比較）', sc: '分数(一)（同分子比较）', en: 'Fractions (I)' },
      { id: 146, code: '3M1', strand: 'M', tc: '長度和距離(四)（km 與 mm）', sc: '长度和距离(四)（km 与 mm）', en: 'Length (IV) — km & mm' },
      { id: 149, code: '3M4', strand: 'M', tc: '時間(四)（24 小時制）', sc: '时间(四)（24 小时制）', en: 'Time (IV) — 24-Hour Clock' },
      { id: 152, code: '3S2', strand: 'S', tc: '三角形（三邊關係）', sc: '三角形（三边关系）', en: 'Triangles' },
      { id: 153, code: '3D1', strand: 'D', tc: '棒形圖(一)（一格代表多單位）', sc: '棒形图(一)（一格代表多单位）', en: 'Bar Charts (I)' }
    ],
    P4: [
      { id: 5, code: '4N5', strand: 'N', tc: '四則運算(二)（先乘除後加減）', sc: '四则运算(二)（先乘除后加减）', en: 'Four Operations (II)' },
      { id: 6, code: '4N6', strand: 'N', tc: '分數(二)（同分母加減化最簡）', sc: '分数(二)（同分母加减化最简）', en: 'Fractions (II)' },
      { id: 4, code: '4N4', strand: 'N', tc: '公倍數和公因數（H.C.F. / L.C.M.）', sc: '公倍数和公因数（H.C.F. / L.C.M.）', en: 'Common Multiples & Factors' },
      { id: 9, code: '4M1', strand: 'M', tc: '周界(一)（長方形周界）', sc: '周界(一)（长方形周界）', en: 'Perimeter (I)' },
      { id: 10, code: '4M2', strand: 'M', tc: '面積(一)（正方形面積）', sc: '面积(一)（正方形面积）', en: 'Area (I)' },
      { id: 11, code: '4S1', strand: 'S', tc: '四邊形(三)（特性辨識）', sc: '四边形(三)（特性辨识）', en: 'Quadrilaterals (III)' }
    ],
    P5: [
      { id: 16, code: '5N2', strand: 'N', tc: '分數(三)（異分母加減）', sc: '分数(三)（异分母加减）', en: 'Fractions (III) — Unlike Denominators' },
      { id: 19, code: '5N5', strand: 'N', tc: '分數(五)（整數除以分數）', sc: '分数(五)（整数除以分数）', en: 'Fractions (V) — Division' },
      { id: 21, code: '5A2', strand: 'A', tc: '簡易方程(一)（一步天平求解）', sc: '简易方程(一)（一步天平求解）', en: 'Simple Equations (I)' },
      { id: 22, code: '5M1', strand: 'M', tc: '面積(二)（三角形面積）', sc: '面积(二)（三角形面积）', en: 'Area (II) — Triangles' },
      { id: 23, code: '5M2', strand: 'M', tc: '體積(一)（長方體體積）', sc: '体积(一)（长方体体积）', en: 'Volume (I)' },
      { id: 15, code: '5N1', strand: 'N', tc: '多位數（四捨五入至萬位）', sc: '多位数（四舍五入至万位）', en: 'Large Numbers — Rounding' }
    ],
    P6: [
      { id: 27, code: '6N1', strand: 'N', tc: '小數除法（餘數還原陷阱）', sc: '小数除法（余数还原陷阱）', en: 'Decimal Division — Remainder Trap' },
      { id: 30, code: '6N4', strand: 'N', tc: '百分數(二)（逆推原價）', sc: '百分数(二)（逆推原价）', en: 'Percentages (II) — Original Price' },
      { id: 31, code: '6A1', strand: 'A', tc: '簡易方程(二)（括號方程）', sc: '简易方程(二)（括号方程）', en: 'Simple Equations (II)' },
      { id: 34, code: '6M3', strand: 'M', tc: '周界(二)（半圓周界加直徑）', sc: '周界(二)（半圆周界加直径）', en: 'Perimeter (II) — Semicircle' },
      { id: 35, code: '6M4', strand: 'M', tc: '速率（全程平均速率含休息）', sc: '速率（全程平均速率含休息）', en: 'Speed — Average Speed' },
      { id: 41, code: '6D4', strand: 'D', tc: '統計的應用及誤用（截斷縱軸）', sc: '统计的应用及误用（截断纵轴）', en: 'Using & Misusing Statistics' }
    ]
  };

  function toHalfWidthAscii(str) {
    var s = String(str || '');
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code === 0x3000) out += ' ';
      else if (code >= 0xFF01 && code <= 0xFF5E) out += String.fromCharCode(code - 0xFEE0);
      else out += s.charAt(i);
    }
    return out;
  }

  function normalizeChar(ch) {
    var c = String(ch || '').toUpperCase();
    if (c === 'O') return '0';
    if (c === 'I' || c === 'L') return '1';
    return c;
  }

  function checksumA(gIdx, mask) {
    return (((gIdx + 1) * 7 + mask * 11 + 5) ^ (mask >> 2)) & 15;
  }

  function checksumB(gIdx, mask) {
    return (((gIdx + 3) * 19 + mask * 23 + 13) ^ (gIdx * 5)) & 31;
  }

  function cloneItem(it) {
    if (!it) return null;
    return {
      id: it.id,
      code: it.code,
      strand: it.strand,
      tc: it.tc,
      sc: it.sc,
      en: it.en
    };
  }

  function encode(grade, missedMask) {
    var gIdx = GRADE_LIST.indexOf(String(grade || '').toUpperCase().trim());
    if (gIdx < 0) return '';
    var mask = (parseInt(missedMask, 10) || 0) & 63;
    var c0 = String(gIdx + 1);
    var c1 = ALPHABET.charAt((mask >> 1) & 31);
    var c2 = ALPHABET.charAt(((mask & 1) << 4) | checksumA(gIdx, mask));
    var c3 = ALPHABET.charAt(checksumB(gIdx, mask));
    return c0 + c1 + c2 + c3;
  }

  function encodeFromBooleans(grade, correctFlags) {
    var mask = 0;
    var list = Array.isArray(correctFlags) ? correctFlags : [];
    for (var i = 0; i < 6 && i < list.length; i++) {
      if (!list[i]) mask |= (1 << i);
    }
    return encode(grade, mask);
  }

  function decode(rawCode) {
    var cleaned = toHalfWidthAscii(rawCode).replace(/[\s\-_]+/g, '').toUpperCase();
    if (cleaned.length !== 4) return null;
    var gChar = normalizeChar(cleaned.charAt(0));
    var gNum = parseInt(gChar, 10);
    if (!(gNum >= 1 && gNum <= 6) || String(gNum) !== gChar) return null;
    var gIdx = gNum - 1;
    var v1 = ALPHABET.indexOf(normalizeChar(cleaned.charAt(1)));
    var v2 = ALPHABET.indexOf(normalizeChar(cleaned.charAt(2)));
    var v3 = ALPHABET.indexOf(normalizeChar(cleaned.charAt(3)));
    if (v1 < 0 || v2 < 0 || v3 < 0) return null;
    var mask = ((v1 & 31) << 1) | ((v2 >> 4) & 1);
    var chkA = v2 & 15;
    var chkB = v3 & 31;
    if (chkA !== checksumA(gIdx, mask) || chkB !== checksumB(gIdx, mask)) return null;
    var grade = GRADE_LIST[gIdx];
    var units = GRADE_UNITS[grade] || [];
    var items = GRADE_ITEMS[grade] || [];
    var starter = GRADE_STARTERS[grade] || null;
    var missedIndices = [];
    var weakUnitIds = [];
    var weakUnits = [];
    var weakStrands = [];
    var seen = {};
    var strandCounts = {};
    var strandSeen = {};
    for (var i = 0; i < 6; i++) {
      if (mask & (1 << i)) {
        missedIndices.push(i);
        var uid = units[i];
        var meta = items[i] || null;
        if (uid && !seen[uid]) {
          seen[uid] = true;
          weakUnitIds.push(uid);
          if (meta) weakUnits.push(cloneItem(meta));
        }
        if (meta && meta.strand) {
          strandCounts[meta.strand] = (strandCounts[meta.strand] || 0) + 1;
          if (!strandSeen[meta.strand]) {
            strandSeen[meta.strand] = true;
            weakStrands.push(meta.strand);
          }
        }
      }
    }
    var primaryStrand = '';
    var bestCnt = 0;
    for (var si = 0; si < weakStrands.length; si++) {
      var stKey = weakStrands[si];
      if ((strandCounts[stKey] || 0) > bestCnt) {
        bestCnt = strandCounts[stKey] || 0;
        primaryStrand = stKey;
      }
    }
    var recUnit = weakUnits.length ? cloneItem(weakUnits[0]) : cloneItem(starter);
    return {
      code: encode(grade, mask),
      grade: grade,
      missedMask: mask,
      missedIndices: missedIndices,
      weakUnitIds: weakUnitIds,
      weakUnits: weakUnits,
      weakStrands: weakStrands,
      primaryStrand: primaryStrand,
      recommendedUnitId: recUnit ? recUnit.id : (starter ? starter.id : 1),
      recommendedUnit: recUnit,
      starterUnitId: starter ? starter.id : 1,
      score: 6 - missedIndices.length,
      total: 6
    };
  }

  root.SoboCheckupCode = {
    ALPHABET: ALPHABET,
    GRADE_UNITS: GRADE_UNITS,
    GRADE_ITEMS: GRADE_ITEMS,
    GRADE_STARTERS: GRADE_STARTERS,
    STRAND_NAMES: STRAND_NAMES,
    encode: encode,
    encodeFromBooleans: encodeFromBooleans,
    decode: decode
  };
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
