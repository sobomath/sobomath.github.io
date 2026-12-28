# Units 6–10 · 兒童工程上線契約

**Verdict:** engineering launch candidate. Units 6–10 now use the same
skill-world → short action → one toy → child-controlled quiz grammar proven on
Units 1–5. Real learner desire and delayed retention remain field claims, not
automated-test claims.

## Skill worlds

| Unit | Curriculum | Kid world |
|---|---|---|
| 6 | 分數(二) | **分數燈籠坊** |
| 7 | 小數(一) | **小數點市集** |
| 8 | 小數(二) | **小數收銀局** |
| 9 | 周界(一) | **周界圍欄園** |
| 10 | 面積(一) | **面積鋪地坊** |

Home map, hub header, practice/quiz chrome and shared runtime use these names;
the curriculum title remains available to parent/report surfaces.

## Kid-action SSOT

1. **Unit 6:** 約到最簡／分出整數／變成假分數／只加分子／只減分子／圈出一共／看故事選加減／最終亮燈
2. **Unit 7:** 貼對小數位／對齊再比較／去掉尾零再看／先湊錢盤／最終驗貨
3. **Unit 8:** 對齊小數點／不夠就借位／百分位對齊／補零再計算／先選加或減／最終結帳
4. **Unit 9:** 走外圍一圈／圍出長方形／先估再量／擦掉內邊／完成圍欄
5. **Unit 10:** 塗滿方格／長乘寬／邊長乘邊長／補回缺角／拆成長方形

## Shared launch bar

- Hub shows one short instruction, an honest sequential path and one primary
  CTA. Day grid, diagnostic/visual routes, toy box, progress and duplicate
  branding remain outside the first child task.
- Every day has exactly one primary interactive. Curriculum subtitle, lecture
  paragraph and Sobo mission prose do not compete with the toy.
- Every day also exposes one compact 44px「聽」control that reads the hidden
  explanation aloud; it is secondary, localized and never satisfies the toy gate.
- Quiz and numpad remain hidden until the toy gate completes; Units 6–10 then
  wait for the child to tap「開始答題」.
- Unit 6 and 7 surface their 48-hour delayed-mastery state only after all hard
  clears. Unit 8 pass thresholds now match the day quiz bars.
- Finale chrome uses 最終亮燈／最終驗貨 rather than Boss vocabulary.
- Independent review follow-up: Unit 7 wrong digit now retries while the correct
  tenths digit is affirmed; Unit 6 synthetic lock-in stays in the lantern world;
  Unit 8 uses honest CPA bridge labels; Unit 10 direct jobs align in SC and EN.
- Parked generic navigation is both visually hidden and `aria-hidden`/`inert`,
  so screen-reader users receive the same one-path hub as sighted users.

## Independent engineering launch scores

| Unit | Walk-in | Action clarity | Play-first | Feedback / i18n | Honesty / SSOT | Score |
|---|---:|---:|---:|---:|---:|---:|
| 6 | 94 | 95 | 94 | 93 | 94 | **94** |
| 7 | 94 | 95 | 94 | 94 | 94 | **94** |
| 8 | 94 | 95 | 94 | 94 | 93 | **94** |
| 9 | 94 | 95 | 95 | 93 | 93 | **94** |
| 10 | 94 | 95 | 95 | 93 | 93 | **94** |

These are implementation/evidence scores, not percentages of learning.

## Content integrity

Question banks were not remounted:

- Unit 6 `v197`
- Unit 7 `v199`
- Unit 8 `v199`
- Unit 9 `v200`
- Unit 10 `u10-95p`

## Verification

```bash
node scripts/smoke_units6_10_launch.js
node scripts/smoke_unit6_cpo_worldclass.js
node scripts/smoke_unit7_cpo_worldclass.js
node scripts/smoke_unit8_cpo_worldclass.js
node scripts/smoke_unit9_cpo_worldclass.js
node scripts/smoke_unit10_cpo_worldclass.js
node scripts/build_map_progress.js --check

python3 scripts/verify_unit6_cpo.py
python3 scripts/verify_unit7_cpo.py
python3 scripts/verify_unit8_cpo.py
python3 scripts/verify_unit9_cpo.py
python3 scripts/verify_unit10_cpo.py
python3 scripts/verify_units6_10_all_days.py
```

The all-day browser audit covers all 29 day pages at 390×844 and requires one
primary toy, a visible first-viewport play surface, hidden/locked quiz,
non-visible lecture/mission/curriculum chrome, no clipped title, no horizontal
overflow, a working localized read-aloud control and no page error.

The complete repository `check_static.sh` reaches and passes all Units 6–10
gates, then remains red on unrelated baseline checks (including Unit 21/22
empty-toy events, Unit 28 CPA/pass drift, native parent-auth policy and bundle
budgets). Those failures are not introduced or masked by this unit wave.
