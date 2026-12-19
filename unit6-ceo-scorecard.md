# Unit 6 CEO Scorecard — 分數燈籠坊 V1

**Unit**: 4N6 分數（二）  
**Branch**: `cursor/unit6-worldclass-v1-b270`  
**Bank**: `unit_06.json` **v197** · 270 Q（敘事不重寫）

## Baseline → V1 target

| Dimension | Baseline | V1 target | V1 notes |
|-----------|---------:|----------:|----------|
| Theme / Fantasy | 72 | ≥ 88 | Hub 分數燈籠坊三層＋八站軌道、孩子站點名 |
| Operability | 45 | ≥ 90 | `labGateMaxDay(6)=8`；單一 primary；玩具進主路 |
| Flow / Desire | 48 | ≥ 88 | Mission → toy gate → lantern quiz；玩具箱＋Boss |
| Learning Honesty | 40 | ≥ 90 | Soft-pass 硬鎖；`beginUnit6LockIn`；修復站 |
| CPA / Transfer | 60 | ≥ 88 | 先操作燈籠再選答；D8 四站真機台 |
| Finish = Learned | 34 | ≥ 82 | Lock-in＋燈籠蓋章（48h delayed → V1.1） |
| **Composite** | **50** | **≥ 90** | |

## V1 shipped

- Lab gates + `specsByUnit[6]` + `unit6SoboMission`
- Toys emit `action:'complete'`；Day pages `data-primary-interactive="1"`
- Quiz `lantern_step` / `bindLanternStepQuiz`（D1–D8 子集）
- Soft-pass includes unit 6；repair panel by mtag；3-item lock-in；燈籠蓋章
- Hub：框／亮紙／同剪三層＋八站軌道＋自由玩玩具箱＋`visual.html` 沙盒
- Day8 Boss：安檢／比亮／整數門／只減分子四站控制室

## Explicit non-goals (V1)

- 不重寫整份 bank 敘事
- 不做完整 48h delayed mastery（V1.1）
- 不改品牌為披薩城；不改分數答案為 numpad
- 不改首日 Kid Flow／能量總量／自動付費牆

## Verify

```bash
node scripts/smoke_unit6_worldclass_v1.js
node scripts/smoke_unit6_game_teach.js
node scripts/smoke_fix_4n6_pedagogy.js
```

## 9-year-old test (post-V1)

放學後會不會吵著再開燈籠坊？→ 目標：**會**（玩具箱＋控制室 Boss＋蓋章儀式）。
