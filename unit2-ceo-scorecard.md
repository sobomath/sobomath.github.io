# Unit 2 · 4N2 除法貨運港 — CPO scorecard（獨立評測）

**Unit:** 2 · EDB `4N2` 除法(二)（兒童世界：除法貨運港）  
**Bank:** unchanged this round (`v199` / `unit2-worldclass-v2`)  
**This round:** walk-in 貨運港 · 一關一職 · 講義折疊 · 開閘後可見「開始答題」· 2×4 工位 · 地圖 SSOT

Do **not** read six-role ≥95 as field retention. Scores below are **independent** of other units.

---

## Independent CPO scores (after iteration)

| Dimension | Score | Why |
|---|---|---|
| Walk-in 第一屏 | 93 | 走進除法貨運港：碼頭 SVG、一句「先派船裝貨」、2×4 工位、今日開港出貨。講義／日表／誠實句／延遲 CTA 停在螢幕外。 |
| 兒童語言 | 93 | 可見標題：今天先派船／試商調船／不夠除寫 0／大船估商／湊整射靶／餘數閘門／送貨訂單／倉庫 Boss。聽說明無 emoji。 |
| Play-first / Flow | 94 | 玩具在上；`#quizArea` 要點「開始答題」才出現。D1–D8 工位閘門；D8 Boss 同樣要開始答題。 |
| 一關一職 | 92 | 每日一個主玩具。D2 試商示範／D6 陷阱摺進 `.u2-more`。D5 射靶、D7 訂單、D8 四機是當日工作。 |
| CPA 誠實 | 90 | 貨運港派船 → 長除出貨單；D1 閘門仍是 mission-only（派船不能跳過）。題庫未重裝。 |
| 390px | 93 | 2×4 工位 min-height 44px；頂欄短職稱；答題前不把題庫塞在玩具下面。 |
| Map SSOT | 94 | 地圖 `kid_tc`＝除法貨運港；課綱 `tc` 仍是除法(二)。 |
| **總分** | **93** | 可上線黃金槓。課堂實測仍待 TestFlight。 |

---

## What changed this round

1. **Walk-in hub** `body.u2-kid-hub`：出貨路線改 2×4 工位，箭頭停用。
2. **Day pages** `body.u2-day`：兒童職稱；講義／聽說明／圖解在 `.u2-more`。
3. **Play-first** `u2-quiz-compact`：開閘後顯示「開始答題」，點了才展開題庫。
4. **Map** `kid_tc` → 除法貨運港。

```bash
node scripts/smoke_unit2_cpo_worldclass.js
```

---

# Evidence Scorecard V2 (kept)

**Verdict: engineering ship candidate (V2 honesty loop); field mastery still pending 48–72h data.**
Brand: **除法貨運港 · 和數寶練除法** · bank stamp **v199** · source `unit2-worldclass-v2`

V1 closed the operable long-div loop. V2 closes the **playable harbor**, **過關 ≠ 已學會**, and **transfer** gaps.

| Lens | Engineering evidence | Score |
|------|----------------------|------:|
| Curriculum / CPA | Operable cargo (派船→裝載→剩餘) + mission harbor consequences + Day6 remainder mission | **93** |
| Game-teach / agency | No Day1 cargo lab bypass; Day8 four-machine mini-fights; Day1 slim | **92** |
| Content honesty | 16 explain/order/strategy; Day7 rem-context inject; D7/D8 assessment | **93** |
| Feedback / repair | Soft-pass lock-in with **fresh isomorphic** items (not session replay) | **94** |
| Flow / delight | Hub dual status chips; CTA state machine (locked / wait / ready / mastered) | **90** |
| Finish = learned | Badge + home-map「已學會」hard-gated on delayed mastery; 過關 shows `cleared-wait` | **95** |
| Engineering / QA | V2 runtime state gates + golden/lint suite | **94** |

## Product evidence (V2 delta)

- `MathDivisionCargoPort` is choice-driven (boats → load → rem); wrong answers shake the fleet.
- `MathDivisionMission` paints harbor boats/crates as stages succeed.
- Day1 lab opens only on `u2d1_division_mission` complete (cargo is play, not bypass).
- Day6 mounts remainder mission `47÷5` as primary lab gate.
- Hub shows **過關進度** vs **已學會**; retention CTA tracks 48h readiness.
- Soft-pass lock-in generates new exact/estimate/rem items (`_u2LockInFresh`).
- Day7 injects rem-context **and** keeps `assessment_kind` (no clobber).
- Day1 sequential: cargo 派船前置 → Mission → quiz; D1–4/D6 mission-only lab gates.
- Home-map Unit2「已學會」needs delayed mastery; days-cleared shows amber `cleared-wait`.
- Day8 machines require correct mini-MC before CTA unlocks.

## Claims deliberately not made

- We do not claim 95% retention before real 48–72h learner data exists.
- We do not claim spoken explanation; evidence is authored MC explain/order/strategy.
- Engineering scores ≠ kid desire field scores; V2 targets honesty + agency for field trials.

## Verification

```bash
node scripts/smoke_unit2_worldclass_v2_runtime.js
node scripts/smoke_unit2_worldclass_v1_runtime.js
node scripts/smoke_unit2_game_teach.js
node scripts/smoke_unit2_display_worldclass.js
node scripts/smoke_fix_4n2_pedagogy.js
bash scripts/verify_unit2_golden.sh
python3 scripts/lint_questions.py unit_02.json
```
