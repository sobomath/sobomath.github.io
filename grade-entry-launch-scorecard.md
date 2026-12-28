# 年級入口三世界 · 工程上線評分卡

**Verdict:** engineering launch candidate for the three grade-entry first worlds
(P4 → Unit 1, P5 → Unit 15, P6 → Unit 27). These scores are implementation
evidence, not live retention.

Cosmos door and [`grade-routing.js`](../MathGames/WebContent/engine/grade-routing.js)
only send a child into one of these three skill worlds.

## Skill worlds

| Unit | Curriculum | Kid world |
|---|---|---|
| 1 | 乘法(二) | **乘法積木坊** |
| 15 | 多位數 | **億城建築師** |
| 27 | 小數(四) | **小數點快遞局** |

## Kid-action SSOT

1. **Unit 1:** 先疊格子／向左一格／三位數也能乘／接住進位／先湊整／完成訂單
2. **Unit 15:** 由右蓋到億／只看個位／看下一位補零／大數一樣湊／最終驗收
3. **Unit 27:** 先搭電梯／對齊小數點／除數變裝／兩邊一起移／剛好分完／**最終派送**

EN for Unit 27: Ride the lift / Align the point / Costume the divisor / Shift both sides / Share exactly / Final dispatch.

Hub stations, day titles, Sobo lines, and lock copy use the same verbs. Unit 27
no longer shows **Boss** or **雷達** to children.

## Shared launch bar

- Compact 44px「聽」on Units 1, 6–15, and 27, pulled out of `#dayTeachDetails`.
- 「開始答題」after the toy gate on Unit 27 and Unit 1 **D2–D6**.
- Unit 1 Day 1 first visit keeps **4×2 quiz-first** (`直接答第 1 題` / `開始答題`).
- `labGateMaxDay(27) === 6` with `u27d6_trap_radar`.
- Unit 1 D2–D6 use `u1-lab-focus` / `u1-quiz-compact`; D1 quiz-first is excluded.
- Hubs park day-grid, diagnostic, and Unit 27’s toy box; parked chrome is `aria-hidden` / `inert`.
- Island lock copy is「先過向左一格」, not「先過第2關」.
- Passed ≠ mastered remains the honesty line.

## Independent engineering launch scores

| Unit | Walk-in | Action clarity | Play-first | Feedback / i18n | Honesty / SSOT | Score |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 95 | 96 | 95 | 94 | 95 | **95** |
| 15 | 96 | 96 | 95 | 95 | 95 | **95** |
| 27 | 95 | 96 | 95 | 94 | 95 | **95** |

These are implementation/evidence scores, not percentages of learning.

## Content integrity

Question banks were not remounted:

- Unit 1 stamp `v203` · source includes `unit1-p4-learn` (stem skin only; answers unchanged)
- Unit 15 stamp `v203` · source `six-role-95-cycle2 + unit15-cpo-closeout`
- Unit 27 stamp `v274` · source `polish-6n1:six-role-95… + unit27-cpo-closeout + unit27-p6-learn`

## Verification

```bash
node scripts/smoke_grade_entry_launch.js
node scripts/smoke_unit1_cpo_worldclass.js
node scripts/smoke_unit15_cpo_worldclass.js
node scripts/smoke_unit27_cpo_worldclass.js
python3 scripts/verify_grade_entry_all_days.py
```

`scripts/check_static.sh` now wires the grade-entry launch smoke and the 17-page
390×844 audit. Other baseline red lights in that script are unchanged.
