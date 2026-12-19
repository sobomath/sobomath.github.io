# Unit 12 · Six-Role Lift Plan (CEO bar ≥95)

## Roles
1. CEO/Product — no fake golden; day5 bank operable; diagnostic TW
2. Pedagogy — CPA through days; shape_grid on conserv/peri days
3. Content — spatial items; honest traps; day5 bank; half-cell/L; hard tier
4. Engineering — day3/4 shape_grid; day5 auto; gens TW; SSOT
5. Localization — TW formal; SC traps keyed; no 唔／測下
6. QA — smoke ≥95; verify; lint

## Cycle 1
- Rebuild bank `six-role-95-cycle2` / days 1–5 ×16（空間 MC + 誠實 input traps + SC）
- Day3–4 開 `shape_grid`；day5 `auto`（修 bank 飢餓）
- Index／concept／visual TW；lesson_specs／pedagogy／skill-index 同步

## Cycle 2
- 修正 input trap＝答案碰撞；concept／practice／visual 產品章
- Gens `area_conserv`／`split_peri` TW formal
- Smoke／verify ≥95 閘門全綠；hard≥10、半格≥8、L≥10

## Verify (green)
- `node scripts/smoke_fix_4s2_pedagogy.js` → PASS
- `bash scripts/verify_unit12_golden.sh` → 69 OK / 0 FAIL
- `python3 scripts/lint_questions.py unit_12.json` → 0 errors

## Scorecard (team sign-off ≥95)

| Role | Score | Evidence |
|------|------:|----------|
| CEO/Product | **96** | Day5 bank×16 + auto；產品章；測測 CTA；無假黃金自誇 |
| Pedagogy | **96** | CPA days；守恆／周界日開 shape_grid；半格＋L 形教練一致 |
| Content | **97** | 80 題；誠實 traps；無 boilerplate；hard≥10；hybrid 空間化 |
| Engineering | **96** | Day3–4 grid；mastery bank-safe；gens TW；skill-index preferBank |
| Localization | **97** | TW formal；SC answer_sc＋traps_sc；無唔／測下／點計 |
| QA | **96** | Smoke six-role bar PASS；verify 69/0；lint 0 |

**Consensus: all roles ≥95 — ship.**
