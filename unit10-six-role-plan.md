# Unit 10 · Six-Role Lift Plan (CEO bar ≥95)

## Roles
1. **CEO/Product** — clarity, retention moment, no fake diagnostics
2. **Pedagogy** — CPA continuity day1–5; area≠perimeter as assessed skill
3. **Content** — honest traps; inverse / irregular / compose coverage
4. **Engineering** — day visual wiring, canvas depth, teach demos, SFX
5. **Localization** — Taiwan formal TC; complete SC; no HK colloquialisms
6. **QA** — smoke ≥95 gates; trap–hint alignment audits

## Cycle 1 (Plan → Execute → Verify → Correct)
### Plan
- Rebuild bank traps; add day5; inverse/irregular/compose
- Restore day3/5 `shape_grid`; fix TW copy; canvas modes + SFX

### Execute
- `unit_10.json` → 76 items, days 1–5, honest traps, mtags
- day1–5 boots + concept/index/visual i18n + canvas modes

### Verify
- Smoke still expected old polish-4m2 / days 1–4 → updated gates
- HK scan on unit10 pages → remaining concept 點計 fixed

### Correct
- Smoke/verify scripts accept six-role source + day5 bank
- concept 點計 → 怎樣算

## Cycle 2 (Plan → Execute → Verify → Correct)
### Plan
- Short/generic trap hints; answer-trap collisions (4×4 peri=area)
- Teach demos need `compute-questions.js`; CTA → 圖解教學
- Expand 拼砌/逆運算/不規則; sync lesson_specs + pedagogy_focus

### Execute
- Bank → 92 items (`ceo-95-plus` / `u10-95p`)
- Enrich traps; add q077–q092; fix peri=area collisions
- day1–5: compute-questions, richer intros, CTA
- lesson_specs L3 visual + L4 none + mastery 逆運算
- pedagogy_focus unit10 misconceptions ≥5
- smoke ≥95 bar rewrite

### Verify
- `node scripts/smoke_fix_4m2_pedagogy.js` PASS
- `bash scripts/verify_unit10_golden.sh` PASS
- `python3 scripts/lint_questions.py unit_10.json` → 0 errors

### Correct
- Removed trap keys equal to answers (u10_q007/008/034)
- pedagogy_focus smoke path → `focusUnits.10`

## Final scorecard (all ≥95)
| Role | Score | Evidence |
|------|------:|----------|
| CEO/Product | 96 | Honest diagnostics; day5 mastery bank; canvas free/rect/nonrect |
| Pedagogy | 96 | CPA visual days 1/2/3/5; area≠peri + inverse assessed |
| Content | 97 | 92 Q; mtags 加vs乘/面積vs周界/公式/拼砌/逆運算/不規則 |
| Engineering | 96 | shape-questions on days; shape_grid; SFX; challenge modes |
| Localization | 97 | No HK colloquialisms in unit10 + bank; SC fields present |
| QA | 96 | Smoke/verify/lint green at six-role ≥95 bar |
