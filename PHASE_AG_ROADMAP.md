# Phase AG Roadmap — Interactive CPA Wave 2 (CEO Panel → 8.9 → 9.1)

Execution after Phase AF merge. North star: **20 interactive visual units + concept→visual nudge + Wave 14 parsers toward 95% attach**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AG-1** | Pedagogy Captain | Interactive `visual.html` **10 → 20 units** | ✅ code |
| **AG-2** | Pedagogy Captain | `concept.html` → `visual.html` CPA ② nudge | ✅ code |
| **AG-3** | Platform | Wave 14 parsers, attach **93% → 95%** | ✅ code |
| **AG-4** | Ship Captain | `smoke_phase_ag_interactive.js` floor **20/20** | ✅ CI |

## AG-1 — Wave 2 Interactive Units (+10)

| Unit | Topic | Marker |
|------|-------|--------|
| **12** | 圖形分割和拼砌 | `shape-compose` |
| **13** | 方向和位置(三) | `direction-grid` |
| **14** | 棒形圖(二) | `bar-chart` |
| **15** | 多位數 | `number-line-slider` |
| **16** | 分數(三) | `fraction-bar` |
| **17** | 分數(四) | `fraction-pizza` |
| **22** | 面積(二) | `shape-area` |
| **23** | 體積(一) | `shape-grid` |
| **35** | 速率 | `line-chart` |
| **37** | 對稱 | `symmetry-axis` |

Carries forward Phase AD units **5–11, 20, 27, 31** (10 units).

## AG-2 — Concept CPA Nudge

All **20** interactive units: visual CTA on `concept.html` includes `data-cpa-visual-nudge="interactive"` for CPA ② pictorial routing.

## AG-3 — Wave 14 Parsers

| Parser | Target |
|--------|--------|
| `tryPercentToFraction` | `% → 最簡分數` (denom ≤ 100) |
| `tryDecimalToPercent` | 小數 → 百分數 |
| `tryPercentDecimalCompare` | 小數 vs 百分數比較 |
| `tryDecimalAlignSub` | 3.9.9.0 − 3.0.0.0 對齊減法 → vertical |
| `5M2` + `tryVolumeConvert` | 750 cm³ → ml 等容量題 |

Historical goal: **95.0%**. The current release gate uses a conservative raw-bank
regression floor because abstract questions intentionally remain text-only; CPA day
coverage is enforced separately by `sync_day_visual_boot.js --check`.

## CI

```bash
node scripts/smoke_phase_ag_interactive.js
node scripts/smoke_phase_l_wave14.js
bash scripts/check_static.sh
```

## Next: Phase AH

Retention experiments + daily loop polish per CEO panel.
