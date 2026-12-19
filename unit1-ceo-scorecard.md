# Unit 1 · 4N1 乘法(二) — Evidence Scorecard V5 (P4 learn)

**Verdict: engineering launch candidate stays 95.** This wave only makes the
day rule sayable. Bank stamp **v203** · source
`unit1-worldclass-v2-honest-gate + unit1-cpo-closeout + unit1-p4-learn`.
Brand: **乘法積木坊 · 和數寶練乘法**

Walk-in and action clarity stay at the closeout scores. 易懂 and 易學 are
authoring judgments from the 390px toy path, not field retention.

## CPO scores (P4 learn)

| Lens | Closeout | **P4 learn** | Score |
|------|---------:|-------------:|------:|
| 390px walk-in | 96 | Hub one job still parked; first line still 先疊格子。 | **96** |
| Action clarity | 96 | Six job verbs unchanged | **96** |
| 易懂 | ~86 | D2–D6 one sentence; ×10 / 直式 lecture waits until the action | **~93** |
| 易學 | ~84 | Correct action reveals the same sentence; D2–D6 stay on the toy | **~90** |
| Bank pedagogy | 95 | 158 items; answers and traps unchanged; D3/D5 skin only; stamp v203 | **95** |
| Engineering composite | 95 | Same gates, plus the stay-on-toy early return | **95** |

Not a claim about 48–72 hour retention, and not a claim that a child can
explain the rule aloud after one session.

## What a P4 child can say

- Day 1 first visit is still **4×2** before any lesson. Return visits still start with 先疊格子.
- Day 2: `十位那一行，向左一格。` The ×10 badge and “因為 ×10” appear after the row moves.
- Day 3: `下一層，也向左一格。`
- Day 4: `滿十，往左邊送。`
- Day 5: `先湊整，再相乘。`
- Day 6: `選一種工具，做完再出貨。` 拆十捷徑 still waits for the first miss.

Diagram and concept pages keep the longer lecture. Day mounts pass `kidLine:true`.

## Still in force

- Hub stamp, toy box, and route legend stay off the first screen.
- C-1 island is D2 then D4. Never a first-day CTA to D3.
- Day 5 stays estimate-only (`visualMode:'none'`).
- No new 分配法 / 分配律 day. Named 乘法分配律 stays on Unit 5 Day 6.
- 158 items, exact stem duplicates 0, orphan MC traps 0. Digit-only choices still have no invented `options_en`.

## Verification

```bash
node scripts/smoke_unit1_cpo_worldclass.js
node scripts/smoke_unit1_bank_hygiene.js
node scripts/smoke_fix_4n1_pedagogy.js
node scripts/smoke_grade_entry_launch.js
node scripts/smoke_units1_5_launch.js
python3 scripts/lint_questions.py unit_01.json
python3 scripts/verify_unit1_cpo.py
```
