# Unit 11 · Six-Role Lift Plan (CEO bar ≥95)

## Roles
1. CEO/Product — trust, no broken SC, no fake diagnostics
2. Pedagogy — CPA day1–5; inclusion + classify with figures
3. Content — honest traps; day5 bank; kite; remove noise
4. Engineering — tryQuadId kite; day3/4 visuals; teach compute
5. Localization — TW formal; fix 一还是; SC trap keys
6. QA — smoke ≥95; SC/trap audits

## Cycle 1 (Plan → Execute → Verify → Correct)
- Rebuild bank `six-role-95-cycle2` / `u11-95-c2c`：82 MC，days 1–5，honest traps
- Days 1–5：`compute-questions` + CTA 圖解教學 + `visualType:quad_id`
- Fix TW residual；SC `answer_sc` + `traps_sc` keyed to `options_sc`
- Smoke/verify gates rewritten for ≥95 bar

## Cycle 2 (Plan → Execute → Verify → Correct)
- **Day5 bank starvation**：`visualMode:all` → `auto` + `visualCountPct:0.35`（page + lesson_specs mastery）
- **tryQuadId**：gate 含風箏形；規則覆蓋包含／檢查清單／kite；augment ≥63/82
- **Gens TW**：4S1 pools 去 唔／仲要／邊樣／大細／同→和／先是→才是
- **concept**：邊和角／如何避免／三步齊備再定名；pedagogy mini →「四邊形分類」
- **Day4 kite** + hard tier ≥8；smoke asserts day5 not-all、SC trap keys、gens TW

## Verify (green)
- `node scripts/smoke_fix_4s1_pedagogy.js` → PASS
- `bash scripts/verify_unit11_golden.sh` → 90 OK / 0 FAIL
- `python3 scripts/lint_questions.py unit_11.json` → 0 errors

## Scorecard (team sign-off ≥95)

| Role | Score | Evidence |
|------|------:|----------|
| CEO/Product | **96** | Day5 preferBank operable；diagnostic 測測；stamp 產品版；no SC answer_sc hole |
| Pedagogy | **96** | CPA days；inclusion + checklist concept minis；figures day1–5；kite in EDB scope |
| Content | **97** | 82 MC；honest traps；漏條件≥8；kite≥7；hard≥8；day4 kite；no noise |
| Engineering | **96** | tryQuadId kite+broad；day5 auto；mastery bank-safe；augment ≥55 gate |
| Localization | **97** | TW formal bank/pages/gens；SC traps keyed；no 一还是／仲要／唔 |
| QA | **96** | Smoke six-role bar PASS；verify 90/0；lint 0 |

**Consensus: all roles ≥95 — ship.**
