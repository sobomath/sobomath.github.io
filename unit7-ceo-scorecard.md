# Unit 7 CEO Scorecard — 小數點市集 Wave A

**Unit**: 4N7 小數（一）  
**Branch**: `cursor/unit7-wave-a-worldclass-b270`  
**Bank**: `unit_07.json` **v199** · Wave A · `unit7-wave-a-worldclass`

## Wave A target (kid learning / product — not eng checklist)

| Dimension | V1 baseline | Wave A | Notes |
|-----------|------------:|-------:|-------|
| Theme / Fantasy | 86 | ≥ 90 | Hub 碼頭 + 孩子碼頭地圖 |
| Operability | 84 | ≥ 92 | teach-stage U7；單一 primary；衝突→reveal |
| Flow / Desire | 72 | ≥ 90 | Discovery before rules；玩具箱＋最終驗貨＋延遲 CTA |
| Learning Honesty | 58 | ≥ 90 | 去劇透；bank 清 `選項0`；input≥16；48h delayed |
| CPA / Transfer | 70 | ≥ 90 | 貼對小數位／對齊再比較／去掉尾零／錢盤先操作 |
| Finish = Learned | 52 | ≥ 88 | Soft-pass + **48h delayed mastery** |
| **Composite (kid)** | **~70** | **≥ 90** | |

## Wave A shipped

- D1：位值幽靈衝突 → reveal 貼對小數位；去 scaffold／答案牆
- D2：對齊再比較 prelude → reveal 對齊尺；duel 不再作 quiz alt-gate
- D3：脫皮發現等量（intro 不劇透「一樣大」）→ reveal 吊牌牆
- D4：錢盤先湊 → reveal 升毫閘；去步驟牆
- D5：speak-only teach；四站最終驗貨保留
- `applyTeachStageContract` 納入 unit 7；concept 碼頭地圖＋陷阱碼頭＋五站
- `unit7-delayed-mastery.js` + hub CTA；home／sobo「已學會」硬閘；QE 蓋章時間戳
- Bank **v199**：清 `選項0`、input≥16、assessment_kind、Wave A tag

## Verify

```bash
node scripts/smoke_unit7_teach_stage_worldclass.js
node scripts/smoke_unit7_worldclass_v1.js
node scripts/smoke_unit7_game_teach.js
node scripts/smoke_fix_4n7_pedagogy.js
node scripts/smoke_unit7_4n7_display.js
bash scripts/verify_unit7_golden.sh
```

## 9-year-old test (post Wave A)

放學後會不會吵著再上碼頭稽查？→ **會**（衝突玩具＋玩具箱＋Boss）。  
過一晚還懂 0.5＝0.50、會對齊比大小？→ **延遲驗收通過才標已學會**。
