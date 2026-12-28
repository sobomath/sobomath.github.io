# Unit 4 · 4N4 共同數小島 — Evidence Scorecard (Wave A)

**Verdict: proud shippable island; Wave A re-seated meaning before procedure — not yet a flagship kids can’t leave.**  
Brand: **共同數小島 · 和數寶練公倍數／公因數** · bank stamp **v197** · tag `unit4-wave-a-worldclass`

This scorecard separates implemented kid-experience evidence from outcomes that need
real 8–10yo sessions. Passing a smoke is not proof of learning.

## CPO kid scores (Wave A re-rate)

Prior CPO kid composite (pre–Wave A): **80**. Engineering V1 targets were ~90.

| Lens | Pre–Wave A kid | **Wave A kid** | Evidence |
|------|---------------:|---------------:|----------|
| Theme / desire | 86 | **88** | Hub toybox + concept playable map +「回島再開雙跳」 |
| Game-teach / agency | 84 | **90** | Lab gates; D2 pack→elevator; D4 meet→elevator; door-first detective |
| Curriculum / CPA honesty | 72 | **86** | HCF meaning before short-div; hop labeled 圖像→抽象; D5 no keyword wall |
| Content honesty / transfer | 74 | **84** | Bank v197 input / traps / explain; D5 story inputs |
| Feedback / repair | 85 | **86** | Soft-pass / lock-in kept; wrong-door shake + short TTS |
| Finish = learned | 90 | **90** | 48h + mixed + BKT + map hard-gate unchanged |
| **Composite (kid product)** | **80** | **~87** | Field-ready Wave A; not claiming 95% outcomes |

## Wave A product evidence

- **Day2**: `MathMaxPack` prelude → reveal `MathShortDivTeach` elevator; quiz gated on `u4d2_short_div` complete only; intro「先裝最多，再搭電梯。」; LCM spoiler scaffold removed.
- **Day3–4**: Hop CPA `圖像→抽象`; Day4 meet-hop prelude then elevator.
- **Day5**: Intro「當偵探：先選門，選錯會關。」; no keyword slideshow; detective door-first (fail → shake/TTS, correct → answer).
- **Teach-stage**: `applyTeachStageContract` includes unit **4**; `#levelTeach` speak-only on day pages.
- **Concept**: Playable island map (bag primary + hop), trap docks (HCF/LCM swap, list too short), six day nodes, parent fold.
- **Bank**: stamp `v197`; isomorphic MC swapped for input /「哪個不是」/ packing / meet-point / explain assessments.
- **Hub**: stamp Wave A v197; freeplay toybox retained.

## Claims deliberately not made

- No claim of 95% retention or oral explanation before real learner data.
- No claim that Day5 transfer is solved for every novel story structure.
- “Proud shippable” ≠ “flagship kids beg to reopen the lighthouse.”

## Verification

```bash
node scripts/smoke_unit4_teach_stage_worldclass.js
node scripts/smoke_unit4_worldclass_v1_runtime.js
node scripts/smoke_unit4_game_teach.js
node scripts/smoke_fix_4n4_pedagogy.js
python3 scripts/lint_questions.py unit_04.json
```
