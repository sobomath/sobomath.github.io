# Units 26–30 · 兒童工程上線契約

**Verdict:** engineering launch candidate at 95+. Units 26–30 now use the same
skill-world → short action → one toy → child-controlled quiz grammar proven on
Units 1–25. Real learner desire and delayed retention remain field claims, not
automated-test claims.

## Skill worlds

| Unit | Curriculum | Kid world |
|---|---|---|
| 26 | 棒形圖(三) | **雙色棒工房** |
| 27 | 小數除法 | **小數點快遞局** |
| 28 | 分數小數互化 | **百分格工坊** |
| 29 | 百分數(一) | **百分換算坊** |
| 30 | 百分數(二) | **百分浮島** |

Home map, hub header and shared runtime use these names; the curriculum title
remains available to parent/report surfaces. Unit 29 is a convert shop, not a
copy of Unit 28’s grid workshop or Unit 30’s islet.

## Kid-action SSOT

1. **Unit 26:** 今天先看圖例／並排比一比／兩組加起來／格子乘單位／湊整這根棒／最終抓錯
2. **Unit 27:** 先搭電梯／對齊小數點／除數變裝／兩邊一起移／剛好分完／最終派送
3. **Unit 28:** 今天先塗格子／小數塗回分數／擴成分母一百／兩條並排比／看清訂單／最終驗收
4. **Unit 29:** 今天先塗百分／小數換成百分／百分寫成分數／分數換成百分／最終互化
5. **Unit 30:** 拿出一份／佔了幾多％／加價或減價／故事裡的一份／折扣之後／最終分清

Hub rails use one short station verb. Day titles keep the full SSOT job. Finale
chrome uses 最終抓錯／最終派送／最終驗收／最終互化／最終分清 rather than Boss
vocabulary. Internal `eventKey` values such as `u26d6_boss` stay off-screen.

## Shared launch bar

- Hub shows one short instruction, an honest sequential path and one primary
  CTA. Day grid, diagnostic/visual routes, toy box, progress and duplicate
  branding remain outside the first child task.
- Every day has exactly one primary interactive. Curriculum subtitle, lecture
  paragraph and Sobo mission prose do not compete with the toy.
- Every day also exposes one compact 44px「聽」control that reads the hidden
  explanation aloud; it is secondary, localized and never satisfies the toy gate.
- Quiz and numpad remain hidden until the toy gate completes; Units 26–30 then
  wait for the child to tap「開始答題」, docked in the 390px fold. **All kid days
  are lab-gated**, including Unit 26 Day 6 and Unit 30 Day 6.
- Parked generic navigation is both visually hidden and `aria-hidden`/`inert`.
- Unit 28 Days 3–6 and Unit 29 Days 2–5 keep one percent-grid primary (chrome /
  gate only; banks were not remounted).

## Independent engineering launch scores

Rescored from the 390×844 all-day audit (92/92 PASS) plus CPO world-class
smokes 26 / 27 / 30 and the grade-entry three-world contract.

| Unit | Walk-in | Action clarity | Play-first | Feedback / i18n | Honesty / SSOT | Score |
|---|---:|---:|---:|---:|---:|---:|
| 26 | 96 | 96 | 96 | 96 | 96 | **96** |
| 27 | 96 | 96 | 96 | 95 | 96 | **96** |
| 28 | 96 | 96 | 95 | 95 | 95 | **95** |
| 29 | 96 | 96 | 95 | 96 | 96 | **96** |
| 30 | 96 | 96 | 96 | 96 | 96 | **96** |

These are implementation/evidence scores, not percentages of learning.

## Content integrity

Question banks were not remounted:

- Unit 26 source `six-role-95:5D1 honest bar_compound ≥95`
- Unit 27 stamp `v274` · source `polish-6n1:six-role-95 sync-shift attach+hybrid day2 ≥9.7 + unit27-cpo-closeout + unit27-p6-learn`
- Unit 28 source `cpo-p0-hundred-grid`
- Unit 29 source `polish-6n3:six-role-95 clean stems+SC traps+CPA ≥9.7`
- Unit 30 source `ceo-95-6n4-v304`

Unit 30 hub keeps the parked `黃金樣板 v304` stamp and the three parent question
kinds (求數量／百分之幾／增減) off the child walk-in.

## Verification

```bash
node scripts/smoke_units26_30_launch.js
node scripts/smoke_unit26_cpo_worldclass.js
node scripts/smoke_unit27_cpo_worldclass.js
node scripts/smoke_unit27_play_first.js
node scripts/smoke_unit30_cpo_worldclass.js
node scripts/smoke_grade_entry_launch.js

python3 scripts/verify_units26_30_all_days.py
```

Last 390×844 run: **PASS Units 26–30 all-day 390px audit (92 pages)**, including
Unit 26 Day 6 最終抓錯, Unit 28 percent-grid primaries, Unit 29 百分換算坊, and
Unit 30 post-gate「開始答題」in the first viewport.

Launch polish after that pass: hubs park layers / honesty-inline / path-title /
dock-note so the first child task is world + one breath + CTA + readable 3×2
stations (0.78rem, 44px). Compact「聽」no longer says 這一關 / This level. Unit
26 English drops Level N, and the parked visual finale tab reads 抓錯 rather
than Boss. Percent-grid days hide the lecture caption and「看示範答案」, and
Unit 28/29 shade prompts no longer name the cell count.
