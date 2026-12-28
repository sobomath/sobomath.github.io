# Phase Y Roadmap — Content Moat (CEO Panel → 9.3)

Execution after Phase X merge on `main`. North star: **3300 Q depth + 88% visual attach + interactive CPA on weak units**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **Y-1** | Content & Parent Moat | 3300 Q import path (`IMPORT_BUNDLE.md` + `--scan`) | ✅ doc |
| **Y-2** | Visual Wave Captain | Wave 11 parsers → **88.9%** attach; CI floor **88%** | ✅ code |
| **Y-3** | Visual Wave Captain | Interactive visuals: units **11 / 20 / 27** | ✅ code |
| **Y-4** | Content & Parent Moat | Concept CPA depth (41× Day 1) | ⏳ partial — existing micro-lessons; full pass deferred |
| **Y-5** | Content & Parent Moat | Unit 31 word equations **+20** (63 → 83 bank) | ✅ data |

## Y-1 — 3300 Q Import

Owner Mac bundle at `~/Downloads/install_bundle`. See [`IMPORT_BUNDLE.md`](IMPORT_BUNDLE.md):

```bash
python3 scripts/import_install_bundle.py --scan
python3 scripts/import_install_bundle.py --dry-run
python3 scripts/import_install_bundle.py
```

Cloud agent can only document + `--scan`; full import requires Owner Mac.

## Y-2 — Wave 11 Visual Parsers

New parsers in `engine/visual-questions.js` (+ mirror in `visual_coverage.py`):

| Parser | Targets | ~Gain |
|--------|---------|-------|
| `tryQuadId` extended | Unit 11 relationship MC | +11 |
| `tryAlgebraBalance` extended | Unit 20 代數式 | +17 |
| `tryCircleConcept` | Unit 24 circle word/concept | +13 |
| `tryTriangleArea` / `tryTrapezoidArea` | Unit 22 area(二) | +16 |
| `tryAverageBar` extended | Unit 38 average lists | +12 |
| `tryOddEven` / `tryPrimeMc` / `tryDivGrouping` | Units 2–3 | +26 |
| `tryPlaceValue` 十萬/百萬 rounding | Unit 15 | +14 |
| `tryDecimalShareWord` | Unit 27 sharing | +5 |

**Coverage:** 1965 / 2231 (**88.9%**) after Unit 31 +20.

Priority units:

| Unit | Before | After |
|------|--------|-------|
| 11 四邊形(三) | 56% | **86%** |
| 20 代數 | 53% | **100%** |
| 27 小數(四) | 82% | **82%** (≥75% ✓) |

## Y-3 — Interactive Visuals

| Unit | File | Interaction |
|------|------|-------------|
| 11 | `unit11/visual.html` | Tap shape buttons → canvas quad |
| 20 | `unit20/visual.html` | Pick expression → `renderSolver` balance |
| 27 | `unit27/visual.html` | Slider → number line decimal position |

## Y-5 — Unit 31 Word Equations

Added `u31_q064`–`u31_q083` (20× `6A1·文字方程`) to `data/questions/unit_31.json`.

## CI

```bash
node scripts/smoke_phase_l_wave11.js
bash scripts/check_visual_coverage.sh   # floor 88%
bash scripts/check_static.sh
```

## Next: Phase AA

See CEO panel: App Store launch gate live, dogfood sign-off, post-import visual re-baseline toward **90%+**.
