# Unit 27 · 6N1 小數除法 — Evidence Scorecard V3 (P6 learn)

**Verdict: engineering launch candidate at 95+; P6 易懂 ~93, 易學 ~90.**
Six stations keep one toy grammar. Bank stamp **v274** · source
`polish-6n1:six-role-95 sync-shift attach+hybrid day2 ≥9.7 + unit27-cpo-closeout + unit27-p6-learn`.
Brand: **小數點快遞局 · Decimal-point dispatch**

This scorecard distinguishes implemented evidence from outcomes that require
real learners and elapsed time. Passing a string smoke is not proof of learning.
We do **not** claim field retention.

## CPO kid / launch scores

| Lens | Closeout (v273) | **P6-learn (v274)** | Score |
|------|----------------:|--------------------:|------:|
| 390px walk-in | Hub one job; parked chrome | First line is send-the-point, not remainder ban | **96** |
| Action clarity | Six job verbs | One operable one-liner per day | **96** |
| Play-first / CPA | Toys open the lab gate | Post-discovery reveal (點往左 / ＝ / → / ／份) | **95** |
| Feedback / i18n | Trilingual hints + dispatch SSOT | Kid verbs match bank wraps | **95** |
| Honesty / SSOT | Concept minis unsploiled; labGate=6 | Same; remainder stays in the toy box | **96** |
| Bank pedagogy | 90 items; 10 story wraps | 20 D2–D4 wraps; job-verb mouth-feel | **95** |
| Engineering / QA | Hygiene + Playwright D1–D6 + EN | P6 reveal asserts + 950ms D2 wait | **95** |
| **Launch composite** | **95** | P6-learn | **95** |
| **Kid 易懂 (P6)** | walk-in 96 / lecture stack | One verb, no 閘門講義 | **~93** |
| **Kid 易學 (P6)** | hideQuotient hid the rule | Reveal after a correct tap | **~90** |

Still not claiming 95% field retention or that a child can explain aloud
outside the authored sentence.

## P6-learn (this wave)

- Hub site-sub: `今天先送小數點。除 10，點往左。` Remainder ban stays parked.
- Days 1–6 each keep one kid one-liner (除 10／對準上面／變整數／兩邊同移／除到分完／認題型).
- D1 elevator, after a delivery: `除 N，點往左 M 格。`
- D2 align-gate: digits hidden until the aligned tap, then `N ÷ M ＝ Q`.
- D3 costume: rewrite `48 ÷ 0.6 → 480 ÷ 6` without leaking `=80`.
- D5 share: always prints `12.6 ÷ 6 = 2.1 米／份`.
- Bank D2–D4 wraps use 對齊小數點／除數變裝／兩邊一起移 plus 10 life parcels.

## Closeout (still in force)

- MC `traps_en` keys ⊆ `options_en` on every item that has English options.
- Days 1–6 misconception hints are trilingual.
- Visual / concept / practice / hub EN chrome is **Decimal-point dispatch**.
- Concept map kickers are 關卡 1–6; minis do not pre-print 3.45 / 2.4 / 2.1 / 80.
- Hub `#dayGrid` / diagnostic / honesty stay parked.

## Claims deliberately not made

- We do not claim 95% retention before real 48–72h learner data exists.
- We do not claim the child can explain aloud; current evidence is authored
  one-liners plus operable discovery beats.
- Digit-only MC items still omit `options_en` on purpose.
- ×10 / ×100 / ×1000 **practice stems** stay in Unit 18 / 5N4.

## Verification

```bash
node scripts/smoke_unit27_cpo_worldclass.js
node scripts/smoke_unit27_bank_hygiene.js
node scripts/smoke_unit27_play_first.js
node scripts/smoke_grade_entry_launch.js
node scripts/smoke_units26_30_launch.js
python3 scripts/lint_questions.py unit_27.json
python3 scripts/verify_unit27_cpo.py
```
