# Unit 5 · 4N5 運算燈塔 — Evidence Scorecard (Wave A)

**Verdict: proud shippable lighthouse; Wave A reseated conflict before rules — not claiming field 95%.**  
Brand: **運算燈塔 · 和數寶練四則運算** · bank stamp **v197** · tag `unit5-wave-a-worldclass`

This scorecard separates implemented kid-experience evidence from outcomes that need
real 8–10yo sessions.

## CPO kid scores (Wave A re-rate)

Prior CPO kid composite (pre–Wave A): **78**.

| Lens | Pre–Wave A kid | **Wave A kid** | Evidence |
|------|---------------:|---------------:|----------|
| Theme / desire | 88 | **90** | Hub toybox expanded; concept playable map;「回塔再開幽靈」 |
| Game-teach / agency | 82 | **90** | D1 ghost→stamper; D3 true trap→light; lab gates; Boss four toys |
| Curriculum / CPA honesty | 70 | **86** | Conflict before rule; scaffolds removed; speak-only teach |
| Content honesty / transfer | 72 | **84** | Bank v197 input / no filler 97; D7 no 歸一法 wall |
| Feedback / repair | 84 | **86** | Soft-pass / repair station kept |
| Finish = learned | 68 | **90** | 48h delayed mastery + map/badge hard-gate |
| **Composite (kid product)** | **78** | **~88** | Field-ready Wave A; not claiming 95% outcomes |

## Wave A product evidence

- **Day1**: Ghost LTR conflict on `6+8×3` → reveal RankStamper primary; quiz gated on stamper.
- **Day3**: Ghost trap on `6+8×3` → reveal TapToLight on `8×3+5×9`; gate `u5d3_tap_to_light`.
- **Day2/4/5/6/7**: Spoiler mini-step scaffolds removed; Day7 intro no「這就是歸一法」.
- **Teach-stage**: `applyTeachStageContract` includes unit **5**; concept lighthouse map + trap docks + eight stations.
- **Delayed mastery**: `unit5-delayed-mastery.js` + hub CTA; home/sobo hard gates; day8 stamps `hkc_u5_completed_at_v1`.
- **Bank**: stamp `v197`; D7 input items; filler `97` removed.

## Claims deliberately not made

- No claim of 95% retention before real 48–72h learner data.
- No claim every novel word problem is solved without unitary cues.

## Verification

```bash
node scripts/smoke_unit5_teach_stage_worldclass.js
node scripts/smoke_unit5_worldclass_v1.js
node scripts/smoke_unit5_game_teach.js
node scripts/smoke_fix_4n5_pedagogy.js
python3 scripts/lint_questions.py unit_05.json
```
