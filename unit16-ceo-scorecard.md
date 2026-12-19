# Unit 16 · 5N2 分數(三) — Independent Six-Role Scorecard

**Verdict: Ship (≥95)** · source `six-role-95-cycle2` · branch `cursor/unit16-six-role-95-b270`

| Role | Score | Notes |
|------|------:|-------|
| CEO | **96** | P0 generator crash fixed; bank honest; SSOT/days/visual aligned; release gates green |
| Pedagogy | **96** | CPA fraction bars D1–6; compare + any-common-multiple taught; no pre-quiz answer spoil |
| Content | **96** | 96 MC (numpad has no `/`); ≥16/day; 92 visuals; 還剩≥8 non-negative; no stem leakage |
| Engineering | **97** | `fr` shadow fixed; gens attach visuals; practice loads bar+compute; smoke+verify 92 OK |
| Localization | **96** | OpenCC SC; Cantonese scrubbed in bank/SC/visual/concept/pedagogy_focus |
| QA | **97** | smoke PASS; verify 92/0; lint 0; semantic gates (neg remain, leak, SC, spoil) |

## Independent bar (not vs other units)
- Bank-first preferBank + generator backup that actually runs
- MC-primary justified (fraction answers)
- EDB: 通分、約簡、一共/還剩、比較、任何公倍數 — evidenced in bank + visual + compute

## Gates
```
node scripts/smoke_fix_5n2_pedagogy.js   # PASS
bash scripts/verify_unit16_golden.sh       # 92 OK / 0 FAIL
python3 scripts/lint_questions.py unit_16.json  # 0 errors
```
