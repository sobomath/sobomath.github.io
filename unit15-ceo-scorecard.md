# Unit 15 · 5N1 多位數 — Evidence Scorecard V2 (CPO closeout)

**Verdict: engineering launch candidate at 95+.** Five stations keep one toy
grammar. Bank stamp **v203** · source `six-role-95-cycle2 + unit15-cpo-closeout`.
Brand: **億城建築師 · Yi City architect**

This scorecard distinguishes implemented evidence from outcomes that require
real learners and elapsed time. Passing a string smoke is not proof of learning.

## CPO kid / launch scores (closeout)

| Lens | Open (pre-closeout) | **Closeout** | Score |
|------|--------------------:|-------------:|------:|
| 390px walk-in | 96 | Hub one job kept; `#dayGrid` / diagnostic / honesty still parked | **96** |
| Action clarity | 95 | Five job verbs; concept kickers 關卡 1–5 | **96** |
| Play-first / CPA | 94 | Playwright now walks D1 two buildings + D2 ones + D3–D5 toys | **95** |
| Feedback / i18n | ~88 | Five-day `hint_sc`+`hint_en`; EN trap keys ⊆ `options_en`; Yi City SSOT | **95** |
| Honesty / SSOT | 93 | Concept mini no longer prints 46000; D3 day page still clean | **96** |
| Bank pedagogy | 92 | 103 items; orphan traps 0; exact stem dups 0; 10 D3/D4 story wraps | **95** |
| Engineering / QA | 90 | Hygiene smoke + Playwright D3–D5 + EN hub/visual/D3 | **95** |
| **Launch composite** | **94** | Closeout | **95** |
| **Kid composite (CEO)** | **~91** | Closeout | **~94** |

Still not claiming 95% field retention or that a child can explain aloud.

## Closeout (engineering evidence)

- MC `traps_en` keys ⊆ `options_en` on every item that has English options.
- Ten D3/D4「把 N 四捨五入…」clones now use Yi City order / site stories; every wrapped stem still contains 四捨五入.
- Days 1–5 misconception hints are trilingual.
- Visual / concept / practice / hub EN chrome is **Yi City architect**, not Yicheng or Billion-city.
- Concept map kickers are 關卡 1–5 with `data-zh/sc/en`.
- Concept round mini teaches「下一位 ≥5 就進，後面補 0」without pre-printing 46000.
- Day teach captions and visual listen/compare rows have no bulb / speaker / ❌✅ emoji.
- `verify_unit15_cpo.py` walks D3–D5 toys + EN hub / visual / D3 / concept.

## Play-first remount (still in force)

- Hub is one Yi City world: five sequential stations, nested companion CTA, catalog / diagnostic / honesty parked off-screen.
- Days 1–5 each have one primary interactive; `labGateMaxDay(15)===5`.
- D1 two buildings (30582000 → 100000000). D2 tap ones first. D3/D4 decideMode. D5 requireTaps.

## Claims deliberately not made

- We do not claim 95% retention before real 48–72h learner data exists.
- We do not claim the child can explain aloud; current evidence is authored
  hints and operable discovery beats.
- Digit-only MC items still omit `options_en` on purpose.
- Hub `#dayGrid` / diagnostic chips stay parked; that is the 96 walk-in score.

## Verification

```bash
node scripts/smoke_unit15_cpo_worldclass.js
node scripts/smoke_unit15_bank_hygiene.js
node scripts/smoke_fix_5n1_pedagogy.js
node scripts/smoke_units11_15_launch.js
node scripts/smoke_grade_entry_launch.js
python3 scripts/lint_questions.py unit_15.json
python3 scripts/qb_agents/quality_check.py --out reports/unit15-closeout
python3 scripts/verify_unit15_cpo.py
```
