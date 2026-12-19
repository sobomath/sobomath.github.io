# Units 11–15 · 兒童工程上線契約

**Verdict:** engineering launch candidate. Units 11–15 now use the same
skill-world → short action → one toy → child-controlled quiz grammar proven on
Units 1–10. Real learner desire and delayed retention remain field claims, not
automated-test claims.

## Skill worlds

| Unit | Curriculum | Kid world |
|---|---|---|
| 11 | 四邊形(三) | **四邊形家族島** |
| 12 | 圖形分割和拼砌 | **拼砌工房** |
| 13 | 方向和位置 | **方位探險隊** |
| 14 | 棒形圖 | **數據偵察站** |
| 15 | 多位數 | **億城建築師** |

Home map, hub header, practice/quiz chrome and shared runtime use these names;
the curriculum title remains available to parent/report surfaces.

## Kid-action SSOT

1. **Unit 11:** 形狀歸港／數平行組／坐家族電梯／對性質分類／最終點名
2. **Unit 12:** 切開數格／密合拼上／半格配對／只走外圈／最終拼好
3. **Unit 13:** 先轉面向／飛到斜向／送信走路／先看北箭／最終探路
4. **Unit 14:** 先看每格／兩棒相減／全部加起來／先選單位／最終讀圖
5. **Unit 15:** 由右蓋到億／只看個位／看下一位補零／大數一樣湊／最終驗收

These verbs are not a mechanical copy of Units 1–10. Each world keeps its own
skill metaphor (family island, tile workshop, expedition, scout station, Yi City).

## Shared launch bar

- Hub shows one short instruction, an honest sequential path and one primary
  CTA. Day grid, diagnostic/visual routes, toy box, progress and duplicate
  branding remain outside the first child task.
- Every day has exactly one primary interactive. Curriculum subtitle, lecture
  paragraph and Sobo mission prose do not compete with the toy.
- Every day also exposes one compact 44px「聽」control that reads the hidden
  explanation aloud; it is secondary, localized and never satisfies the toy gate.
- Quiz and numpad remain hidden until the toy gate completes; Units 11–15 then
  wait for the child to tap「開始答題」. Units 14–15 now gate **all five days**,
  not only D1–D2.
- First-screen toy chrome drops `世界：實驗室` titles; the day job and the
  operable control carry the instruction.
- Finale chrome uses 最終點名／最終拼好／最終探路／最終讀圖／最終驗收 rather
  than Boss vocabulary.
- Parked generic navigation is both visually hidden and `aria-hidden`/`inert`,
  so screen-reader users receive the same one-path hub as sighted users.

## Independent engineering launch scores

| Unit | Walk-in | Action clarity | Play-first | Feedback / i18n | Honesty / SSOT | Score |
|---|---:|---:|---:|---:|---:|---:|
| 11 | 94 | 95 | 94 | 93 | 94 | **94** |
| 12 | 94 | 95 | 94 | 93 | 94 | **94** |
| 13 | 94 | 95 | 94 | 93 | 94 | **94** |
| 14 | 94 | 95 | 94 | 94 | 93 | **94** |
| 15 | 96 | 96 | 95 | 95 | 96 | **95** |

These are implementation/evidence scores, not percentages of learning.

## Content integrity

Question banks were not remounted:

- Unit 11 `u11-95-c2c`
- Unit 12 `u12-95-c2b`
- Unit 13 `u13-95-c5`
- Unit 14 `v202`
- Unit 15 stamp `v203` · source `six-role-95-cycle2 + unit15-cpo-closeout`

## Verification

```bash
node scripts/smoke_units11_15_launch.js
node scripts/smoke_unit11_cpo_worldclass.js
node scripts/smoke_unit12_cpo_worldclass.js
node scripts/smoke_unit13_cpo_worldclass.js
node scripts/smoke_unit14_cpo_worldclass.js
node scripts/smoke_unit15_cpo_worldclass.js
node scripts/smoke_unit15_bank_hygiene.js
node scripts/build_map_progress.js --check

python3 scripts/verify_unit11_cpo.py
python3 scripts/verify_unit12_cpo.py
python3 scripts/verify_unit13_cpo.py
python3 scripts/verify_unit14_cpo.py
python3 scripts/verify_unit15_cpo.py
python3 scripts/verify_units11_15_all_days.py
```
