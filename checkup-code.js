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
    var cleaned = String(rawCode || '').replace(/[\s\-_]+/g, '').toUpperCase();
    if (cleaned.length !== 4) return null;
    var gNum = parseInt(cleaned.charAt(0), 10);
    if (!(gNum >= 1 && gNum <= 6)) return null;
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
    var missedIndices = [];
    var weakUnitIds = [];
    var seen = {};
    for (var i = 0; i < 6; i++) {
      if (mask & (1 << i)) {
        missedIndices.push(i);
        var uid = units[i];
        if (uid && !seen[uid]) {
          seen[uid] = true;
          weakUnitIds.push(uid);
        }
      }
    }
    return {
      code: encode(grade, mask),
      grade: grade,
      missedMask: mask,
      missedIndices: missedIndices,
      weakUnitIds: weakUnitIds,
      score: 6 - missedIndices.length,
      total: 6
    };
  }

  root.SoboCheckupCode = {
    ALPHABET: ALPHABET,
    GRADE_UNITS: GRADE_UNITS,
    encode: encode,
    encodeFromBooleans: encodeFromBooleans,
    decode: decode
  };
})(typeof window !== 'undefined' ? window : globalThis);
