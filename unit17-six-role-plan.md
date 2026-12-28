# Unit 17 · 5N3 分數(四) — Six-Role ≥95 Plan (independent)

## Cycle 1 ✅
- Block generic `fraction_pizza` VisualQuestions slots for 5N3 (`unit-day.js`)
- `shape-grid.js` `mode:'frac_mul'` area overlap model
- Attach visuals on gens: bar (×int/word/mixed), area (×frac)
- Rebuild bank `six-role-95-cycle2` days 1–6×16, visual 94, clean SC
- Days auto + no answer spoil; Day6 mastery includes `fword_mul`
- Fix concept honest 3×2 area graphic; practice real boot
- Deprecate stale gen/expand scripts; tighten smoke/verify

## Cycle 2 ✅
- visual-questions allow bar/area cross-attach for 5N3
- EDB / home / pedagogy_focus / lesson_specs SSOT
- Index SC scrub; gates green
- Scorecard all roles ≥95

## Verify
```bash
node scripts/smoke_fix_5n3_pedagogy.js
bash scripts/verify_unit17_golden.sh
python3 scripts/lint_questions.py unit_17.json
```
