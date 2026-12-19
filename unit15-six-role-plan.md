# Unit 15 · 5N1 多位數 — Six-Role ≥95 Plan (independent)

## Cycle 1 ✅
- Expand `place-value-chart.js` to 億
- Rebuild bank `six-role-95-cycle1→2` days 1–5×16, input 11, visuals 54
- Days auto + place_value/number_line + preferBank + compute load
- Fix generators (TW formal, attach visuals, odd_even clean)
- skill-index / lesson_specs / pedagogy_focus / hub stamp

## Cycle 2 ✅
- Day2/5 `parityOnly`
- Verify/smoke six-role gates green
- Deprecate `gen_unit15_golden.py`
- Scorecard all roles ≥95

## Verify
```bash
node scripts/smoke_fix_5n1_pedagogy.js
bash scripts/verify_unit15_golden.sh
python3 scripts/lint_questions.py unit_15.json
```
