# Unit 16 · 5N2 分數(三) — Six-Role ≥95 Plan (independent)

## Cycle 1 ✅
- Fix `compute-questions.js` `bar_freq` shadowing of fraction helper `fr`
- Add `fcompare_diff` + attach `fraction_bar` on 5N2 gens; TW traps (no 唔)
- Rebuild bank `six-role-95-cycle2` days 1–6×16, visual 92, compare≥4, clean SC
- Days 1–6: `visualMode:'auto'`, `fraction_bar`, preferBank, no answer spoil
- `fraction-bar.js` `hideLabel` / caption / aria
- skill-index / lesson_specs / pedagogy_focus / hub stamp
- Deprecate `gen_unit16_golden.py` + `expand_unit16_bank.py`

## Cycle 2 ✅
- Visual: any-common-multiple + compare demos; Cantonese scrub
- EDB audit evidence → `fcompare_diff` / bank / `data-visual-*`
- pedagogy_focus misconceptions: 加減搞錯 + 比較
- Verify/smoke six-role gates green
- Scorecard all roles ≥95

## Verify
```bash
node scripts/smoke_fix_5n2_pedagogy.js
bash scripts/verify_unit16_golden.sh
python3 scripts/lint_questions.py unit_16.json
```
