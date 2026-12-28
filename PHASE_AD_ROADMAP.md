# Phase AD Roadmap — Interactive CPA (CEO Panel → 9.2)

Execution after Phase AC merge on `main`. North star: **10 priority units with interactive visual CPA** (extend Phase Y’s 3 → 10).

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AD-1** | Pedagogy Captain | Interactive `visual.html` on units **5–8, 31** | ✅ code |
| **AD-2** | Pedagogy Captain | Mark Phase Y units **9–11, 20, 27** with `data-ad-interactive` | ✅ code |
| **AD-3** | Ship Captain | `smoke_phase_ad_interactive.js` — **10/10** floor | ✅ CI |

## AD-1 — New Interactive Visuals

| Unit | Topic | Interaction | Marker |
|------|-------|-------------|--------|
| **5** | 四則運算(二) | Preset expressions → `MathStepsTeach` 下一步 | `step-teach` |
| **6** | 分數(二) | Preset fractions → pizza/bar + steps | `fraction-pizza` |
| **7** | 小數(一) | Slider + number line compare | `number-line-slider` |
| **8** | 小數(二) | Preset → `MathVertical` + steps | `vertical-math` |
| **31** | 簡易方程(二) | Preset → `renderSolver` balance | `balance-solver` |

## AD-2 — Phase Y Carry-Forward (3 → 10 total)

| Unit | Interaction | Marker |
|------|-------------|--------|
| **9** | Canvas draw perimeter | `canvas-perimeter` |
| **10** | Canvas fill area grid | `canvas-area` |
| **11** | Tap quad shape buttons | `quad-buttons` |
| **20** | Balance expression solver | `balance-solver` |
| **27** | Slider → decimal number line | `number-line-slider` |

## CI

```bash
node scripts/smoke_phase_ad_interactive.js
bash scripts/check_static.sh
```

## Next: Phase AF

Launch polish + retention experiments per CEO panel.
