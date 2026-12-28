# Phase AI Roadmap — Interactive CPA Wave 3 (Pedagogy Captain)

Execution after Phase AG merge. North star: **30 interactive visual units + day micro-nudge + audit clean + CPA skill traceability**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AI-1** | Pedagogy Captain | Interactive `visual.html` **20 → 30 units** | ✅ code |
| **AI-2** | Pedagogy Captain | Day pages: micro-nudge「睇 visual 30 秒再答」 | ✅ code |
| **AI-3** | Platform | Fix unit4 L4 / unit21 L4 duplicate `computeSpec` → `audit_levels` 0 ERROR | ✅ code |
| **AI-4** | Ship Captain | concept → visual → day same **skill ID** (`data-cpa-skill`) | ✅ CI |

## AI-1 — Wave 3 Interactive Units (+10)

| Unit | Topic | Marker |
|------|-------|--------|
| **18** | 小數(三) | `vertical-math` |
| **19** | 分數(五) | `fraction-pizza` |
| **24** | 圓 | `circle-measure` |
| **28** | 小數(五) | `fraction-bar` |
| **29** | 百分數(一) | `fraction-bar` |
| **32** | 角(度) | `protractor-read` |
| **38** | 平均數 | `bar-chart` |
| **39** | 折線圖 | `line-chart` |
| **40** | 圓形圖 | `pie-chart` |
| **41** | 統計誤用 | `chart-compare` |

Carries forward Phase AG units **5–17, 20, 22, 23, 27, 31, 35, 37** (20 units).

## AI-2 — Day Micro-Nudge

`unit-day.js` injects `data-cpa-day-nudge="interactive"` + hint「💡 建議：先睇 visual 30 秒再答」on `#dayIntro` visual links for all **30** interactive units.

## AI-3 — Audit Duplicate Fix

| Level | Before | After |
|-------|--------|-------|
| unit4 L3 | `lcm` hi:10 | `lcm_common` hi:10 (MC 公倍數辨識) |
| unit4 L4 | `lcm` hi:18 | unchanged (L.C.M. drill) |
| unit21 L3 | `eq_basic` (all types) | `eq_basic` types ax / x/a |
| unit21 L4 | `eq_basic` | `bankKind:'word'` (列方程應用題) |

## AI-4 — CPA Skill Linkage

All **30** interactive units: `data-cpa-skill="<EDB code>"` on `concept.html` visual CTA and `visual.html` `#visualDemo`.

## CI

```bash
node scripts/smoke_phase_ai_interactive.js
node scripts/audit_levels.js
bash scripts/check_static.sh
```

## Next: Phase AJ

Retention experiments + daily loop polish per CEO panel.
