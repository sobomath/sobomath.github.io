# Units 1–5 · 兒童首輪上線契約

**Verdict:** engineering launch candidate. Five units now share one kid-facing
grammar: **skill world → short action path → one toy → child-controlled quiz**.
This is not a claim of field retention or delight; those require real learner
sessions and delayed data.

## Shared CPO bar

- World names say both the skill and the play space:
  **乘法積木坊／除法貨運港／質數偵探島／共同數小島／運算燈塔**.
- Hub, day title, concept map and home map use the same short name.
- No top-bar title starts with「第 N 關」and no finale asks children to decode
  “Boss” chrome.
- Hubs show one short instruction, the path and one primary CTA. Diagnostic,
  toy box, progress, retention and parent detail remain in the DOM but are
  outside the child’s first task.
- Unit 4 and 5 future stations are disabled anchors until the previous station
  passes.
- Day first screens park curriculum subtitles, lecture copy and Sobo mission
  prose. The operable toy is the visual instruction.
- Quiz remains gated by the toy; Unit 4 and 5 additionally wait for the child
  to tap「開始答題」after the toy opens.
- A 390×844 browser audit now opens all 34 day pages: each has one primary
  interactive, a visible play surface in the first viewport, and a hidden,
  locked quiz before play.
- Unit 2 and 3 map thresholds are generated from the same pass bars shown by
  their day quizzes.
- Unit 1 surfaces the 48-hour delayed-mastery card only after all six hard
  clears; Unit 5 Day 4 now teaches and quizzes the same left-to-right ×÷ skill.

## Independent engineering launch scores

| Unit | Kid-facing world | 390px walk-in | Action clarity | Play-first / flow | Learning honesty | Launch score |
|---|---|---:|---:|---:|---:|---:|
| 1 | 乘法積木坊 | 96 | 96 | 95 | 96 | **95** |
| 2 | 除法貨運港 | 94 | 95 | 94 | 94 | **94** |
| 3 | 質數偵探島 | 94 | 94 | 93 | 94 | **94** |
| 4 | 共同數小島 | 93 | 94 | 94 | 93 | **94** |
| 5 | 運算燈塔 | 93 | 95 | 94 | 93 | **94** |

Scores reflect implemented and automated evidence only. They do not imply 94%
retention, comprehension or preference in the field.

## Kid-action SSOT

1. **Unit 1:** 先疊格子／向左一格／三位數也能乘／接住進位／先湊整／完成訂單
2. **Unit 2:** 先派船／估錯就改／不夠除寫 0／大船先估／先湊整／看餘數／送貨訂單／最終出貨
3. **Unit 3:** 跳著找倍數／排矩形找因數／成對找因數／分進兩道門／圈出質數／最終破案
4. **Unit 4:** 找共同因數／找最大公因數／找共同倍數／找最小公倍數／看故事選方法／最終挑戰
5. **Unit 5:** 先乘後加／括號先／先算乘法／乘除由左算／先除後減／每一份都乘／先求一份／最終亮燈

## Content integrity

Question banks were not remounted:

- Unit 1 `v203` (P4 learn stem skin; answers unchanged)
- Unit 2 `v199`
- Unit 3 `v200`
- Unit 4 `v197`
- Unit 5 `v197`

Delayed mastery, pass thresholds, misconceptions, quiz gates and authored bank
depth remain in force.

## Verification

```bash
node scripts/smoke_units1_5_launch.js
node scripts/smoke_unit1_cpo_worldclass.js
node scripts/smoke_unit1_bank_hygiene.js
node scripts/smoke_unit2_cpo_worldclass.js
node scripts/smoke_unit3_cpo_worldclass.js
node scripts/smoke_unit4_cpo_worldclass.js
node scripts/smoke_unit5_cpo_worldclass.js

python3 scripts/verify_unit1_cpo.py
python3 scripts/verify_unit2_cpo.py
python3 scripts/verify_unit3_cpo.py
python3 scripts/verify_unit4_cpo.py
python3 scripts/verify_unit5_cpo.py
python3 scripts/verify_units1_5_all_days.py
```
