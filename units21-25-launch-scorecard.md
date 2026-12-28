# Units 21–25 · 兒童工程上線契約

**Verdict:** engineering launch candidate at 95+. Units 21–25 now use the same
skill-world → short action → one toy → child-controlled quiz grammar proven on
Units 1–15. Real learner desire and delayed retention remain field claims, not
automated-test claims.

## Skill worlds

| Unit | Curriculum | Kid world |
|---|---|---|
| 21 | 簡易方程(一) | **兩邊天平** |
| 22 | 面積(二) | **斜切地磚** |
| 23 | 體積(一) | **積木工房** |
| 24 | 圓 | **圓規工房** |
| 25 | 立體圖形(三) | **立體工房** |

Home map, hub header and shared runtime use these names; the curriculum title
remains available to parent/report surfaces.

## Kid-action SSOT

1. **Unit 21:** 兩邊一起拿／先拿走再平分／平分兩邊／先設 x／最終撥平
2. **Unit 22:** 分清高和斜邊／一半再一半／兩條底先加／先認圖再列式／最終鋪磚
3. **Unit 23:** 今天砌盒子／每邊一樣長／兩件拼起來／讀訂單砌盒／先估再量／最終驗收
4. **Unit 24:** 今天張開圓規／圓心釘住／穿過中間最長／每條一樣長／最終抓錯
5. **Unit 25:** 今天轉正方／切開看截面／摺紙變盒子／切開這個球／最終抓錯

Hub rails use one short station verb (兩邊拿／分高／砌盒／張開／轉方). Day
titles keep the full SSOT job. These verbs keep each world’s metaphor (balance
pans, slant tiles, cube benches, compass, kiln). They are not a copy of
Units 11–15 island chrome.

## Shared launch bar

- Hub shows one short instruction, an honest sequential path and one primary
  CTA. Day grid, diagnostic/visual routes, toy box, progress and duplicate
  branding remain outside the first child task.
- Every day has exactly one primary interactive. Curriculum subtitle, lecture
  paragraph and Sobo mission prose do not compete with the toy.
- Every day also exposes one compact 44px「聽」control that reads the hidden
  explanation aloud; it is secondary, localized and never satisfies the toy gate.
- Quiz and numpad remain hidden until the toy gate completes; Units 21–25 then
  wait for the child to tap「開始答題」, docked in the 390px fold. **All kid days
  are lab-gated**, including Unit 23 Day 6 and Unit 25 Day 5.
- Finale chrome uses 最終撥平／最終鋪磚／最終驗收／最終抓錯 rather than Boss
  vocabulary. Internal `eventKey` values such as `u23d6_boss` stay off-screen.
- Parked generic navigation is both visually hidden and `aria-hidden`/`inert`.
- Unit 23 hub is a sequential green workshop path (not a live day grid).

## Independent engineering launch scores

Rescored from the 390×844 all-day audit (83/83 PASS) plus CPO world-class
smokes 21–25.

| Unit | Walk-in | Action clarity | Play-first | Feedback / i18n | Honesty / SSOT | Score |
|---|---:|---:|---:|---:|---:|---:|
| 21 | 96 | 96 | 96 | 94 | 96 | **96** |
| 22 | 95 | 96 | 96 | 94 | 96 | **95** |
| 23 | 96 | 96 | 96 | 95 | 96 | **96** |
| 24 | 96 | 96 | 96 | 95 | 96 | **96** |
| 25 | 96 | 96 | 96 | 94 | 96 | **96** |

These are implementation/evidence scores, not percentages of learning.

## Content integrity

Question banks were not remounted:

- Unit 21 source `six-role-95-cycle2:5A2 MC ≥16/day SC traps balance visuals`
- Unit 22 source `six-role-95-cycle3:5M1 area_shape honest-visuals compound mastery`
- Unit 23 source `six-role-95-cycle2:5M2 MC ≥16/day SC volume_layers bankKind-live no-wrong-method`
- Unit 24 source `six-role-95-cycle2:5S1 MC ≥16/day SC circle_diagram bankKind-live no-pi`
- Unit 25 source `ceo95-c2: unique diagnostic traps + difficulty + solids + input≥30%`

## Verification

```bash
node scripts/smoke_units21_25_launch.js
node scripts/smoke_unit21_cpo_worldclass.js
node scripts/smoke_unit22_cpo_worldclass.js
node scripts/smoke_unit23_cpo_worldclass.js
node scripts/smoke_unit24_cpo_worldclass.js
node scripts/smoke_unit25_cpo_worldclass.js

python3 scripts/verify_units21_25_all_days.py
```

Last 390×844 run: **PASS Units 21–25 all-day 390px audit (83 pages)**, including
Unit 25 Day 2 post-gate「開始答題」in the first viewport.
