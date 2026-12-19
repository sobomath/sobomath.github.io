# Phase F Roadmap (Visual golden wave 2 → 8.5)

Phase F closes the visual coverage gap from **8.0** (post-E) toward **8.5**: geometry, fraction, and stats pilots promoted into golden HTML with CI gates.

| Item | Scope | Status |
|------|--------|--------|
| **F1** | Visual golden wave 2 — geometry L4+, fraction L1–3, stats bar_chart | ✅ |
| **F2** | Wave 3 — quad/direction/protractor parsers + unit 12 mastery | ✅ |
| **F3** | Wave 4 — decimal/fraction/average parsers + decimal L1–3 pilots | ✅ |

## F1 — Visual golden wave 2

**Goal:** Raise session-level visual density on high-impact units while reusing the post-E promote + CI pattern.

### Wave 2 targets

| Cluster | Units | Visual type | Levels |
|---------|-------|-------------|--------|
| Geometry | 9, 10, 22, 23, 24, 33, 34, 36 | `shape_grid` / `fraction_pizza` (circle) | L4+ (L2+ for 3-level units) |
| Fraction | 6, 16, 17, 28 | `fraction_pizza` / `fraction_bar` | L1–3 |
| Stats | 38, 41 | `bar_chart` | all levels (`41` day 2 stays `visualMode:all`) |

Units **14, 39, 40** already ship `visualMode:all` — no F1 change.

### Runtime

- `applyPhaseF1VisualPilot()` in `unit-day.js` (geometry / fraction / stats sub-pilots).
- Skipped when golden boot already has `visualMode !== 'none'` (`applyVisualPilots` guard).

### Golden promotion

```bash
python3 scripts/promote_phase_f1_visuals.py
```

Updates **31** day pages + matching `lesson_specs.json` levels.

### CI

```bash
node scripts/smoke_phase_f1_visual.js
bash scripts/verify_phase_f1_promoted.sh
bash scripts/check_static.sh
```

## Verification on device

1. Unit 10 Day 5 → expect ~45% shape-grid questions on mastery.
2. Unit 16 Day 1 → fraction bar lead-in before drills.
3. Unit 38 Day 3 → bar chart on average mastery.

## Next (post-F1)

- [x] Regenerate `visual_coverage_report.md` and track attach-rate trend
- [x] Wave 3: units 11–13 direction/quad, unit 32 protractor L4+
- [ ] F0 SE perf sign-off (parallel track)

## F2 — Visual golden wave 3

**Goal:** Lift bank attach rate toward **45%** via conservative parsers + shape-partition mastery pilot.

### Wave 3 deliverables

| Area | Change |
|------|--------|
| **quad_id parser** | `tryQuadId()` — unit 11 bank questions attach shape figure |
| **direction_grid parser** | `tryDirectionGrid()` — 方格圖 position prompts |
| **protractor parser** | `tryAngle()` extended to **360°** (reflex angles) |
| **Session pilot** | Unit 12 Day 3 mastery → `shape_grid` auto @ 45% |
| **CI floor** | `check_visual_coverage.sh` — attach rate ≥ **33%** |

### Coverage trend (bank attach)

| Milestone | Rate |
|-----------|------|
| Phase E baseline | 28.8% |
| Post-F1 | 31.9% |
| Post-F2 (Wave 3) | **33.0%** | quad/direction/protractor parsers |
| Target | 45.0% |

### Verification

```bash
python3 scripts/visual_coverage.py
bash scripts/check_visual_coverage.sh
node scripts/smoke_phase_f2_visual.js
bash scripts/verify_phase_f2_promoted.sh
```

## F3 — Visual golden wave 4

**Goal:** Cross **45%** bank attach rate via decimal/fraction/average/area parsers + decimal unit session pilots.

### Wave 4 deliverables

| Area | Change |
|------|--------|
| **number_line parsers** | compare, add, ×÷10/100/1000, ×/÷ integer drills |
| **fraction_bar parser** | 2–3 fraction compute → first operand bar |
| **bar_chart parser** | `tryAverageBar()` for 平均數 data sets |
| **shape_grid parser** | `tryVolumeCube()`, `tryAreaBaseHeight()` |
| **Session pilots** | Units 7/8/15/18/27 L1–3 → `number_line` auto @ 45% (**18** pages) |
| **CI floor** | `check_visual_coverage.sh` — attach rate ≥ **44.5%** |

### Coverage trend (bank attach)

| Milestone | Rate |
|-----------|------|
| Post-F2 | 33.0% |
| **Post-F3 (Wave 4)** | **45.9%** (1013 / 2208) |
| Target | 45.0% ✅ |

### Verification

```bash
python3 scripts/visual_coverage.py
bash scripts/check_visual_coverage.sh
node scripts/smoke_phase_f3_visual.js
bash scripts/verify_phase_f3_promoted.sh
python3 scripts/promote_phase_f3_visuals.py
```
