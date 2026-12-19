# Unit 13 · Six-Role Lift Plan (CEO bar ≥95)

## P0 from CEO audit
1. Day5 bank ≥16 + visualMode auto (fix all starvation)
2. Day3–4 open direction_grid
3. Honest per-option traps; kill boilerplate + 面積/周界 noise
4. SC answer_sc + traps_sc keyed
5. TW formal (no 唔定/唔可以/邊樣/咁/測下)
6. Hard tier + turn-chain / multi-ref / NE≠SE
7. Product stamp; SSOT skill-index / lesson_specs

## Cycle 1
- Rebuild bank `six-role-95-cycle2` days 1–5×16；誠實 traps；SC 齊全
- Day3–4／5 全開 `direction_grid` + day5 `auto`
- Index／concept／visual TW；lesson_specs／pedagogy／skill-index 同步

## Cycle 2
- Gens `dir_*` TW formal + tip／trap2 分錯因
- 去掉指南針題面積／周界噪音 distractors
- Smoke／verify ≥95 全綠；hard≥11

## Verify (green)
- `node scripts/smoke_fix_4s3_pedagogy.js` → PASS
- `bash scripts/verify_unit13_golden.sh` → 47 OK / 0 FAIL
- `python3 scripts/lint_questions.py unit_13.json` → 0 errors

## Scorecard (team sign-off ≥95)

| Role | Score | Evidence |
|------|------:|----------|
| CEO/Product | **96** | Day5 bank×16 + auto；產品章；測測 CTA；精熟名實相符 |
| Pedagogy | **96** | 轉向／地圖日開 direction_grid；面向／NE≠SE／參照 CPA 貫穿 |
| Content | **97** | 80 題誠實 traps；無 boilerplate 濫用；hard≥11；無面積噪音 |
| Engineering | **96** | Day3–5 grid；mastery bank-safe；gens TW；skill-index preferBank |
| Localization | **97** | TW formal；SC answer_sc＋traps_sc；無唔／測下／邊樣 |
| QA | **96** | Smoke six-role bar PASS；verify 47/0；lint 0 |

**Consensus: all roles ≥95 — ship.**
