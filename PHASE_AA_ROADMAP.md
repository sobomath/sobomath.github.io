# Phase AA Roadmap — App Store Launch Gate (CEO Panel → 9.5+)

Execution after Phase Z merge on `main`. Historical north star: **launch-ready build**
with dogfood sign-off and ASC kit live. The former 90% raw attach target was retired
because it counted intentionally abstract questions as failures.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AA-1** | Ship Captain | Launch gate in GitLab CI + `smoke_phase_aa_launch.js` | ✅ code |
| **AA-2** | Loop Architect | Dogfood sign-off doc + `smoke_phase_aa_dogfood.js` | ✅ doc + CI |
| **AA-3** | Visual Wave Captain | conservative regression floor + 100% CPA day policy | ✅ code |
| **AA-4** | Content + Visual | Wave 12 parsers (units 31/33/25/40/35/28) | ✅ code |

## AA-1 — App Store Launch Gate Live

| Change | File |
|--------|------|
| GitLab `launch-gate` job runs full pre-archive gate | `.gitlab-ci.yml` |
| Gate runs AA smokes after Phase X ship | `testflight_gate.sh` |
| ASC + QA checklist Phase AA rows | `TESTFLIGHT_QA.md`, `ASC_LAUNCH_KIT.md` |

Local gate:

```bash
bash scripts/testflight_gate.sh
```

## AA-2 — Dogfood Sign-off

Manual (device + TestFlight):

1. Upload build → invite 5 families
2. Track 7 consecutive days per [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md)
3. Fill [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md) when ≥4/5 families complete
4. SE median ×3 on [`perf-signoff.html`](PERF_SIGNOFF_SE.md)

Exit criteria (unchanged from Phase X):

| Gate | Target |
|------|--------|
| Families completing 7-day sheet | ≥ **4 / 5** |
| P0 bugs | **0** open |
| P1 bugs | ≤ **3** with workaround |

## AA-3 — Visual regression and CPA policy

| Metric | Before (Phase Y) | After (Phase AA) |
|--------|------------------|------------------|
| CI floor | 88.0% | **90.0%** |
| Actual attach | 88.3% (1971/2231) | **91.4%** (2040/2231) |

Post-import (3300 Q on Owner Mac): re-run coverage + raise `smoke_phase_o_golden.js` floor to **≥3000**.

## AA-4 — Wave 12 Parsers

| Parser | Units | Examples |
|--------|-------|----------|
| `tryBalanceWord` (extended) | 31 | 剪去剩、平均分成、每袋共 |
| `tryVolumeConvert` | 33 | cm³↔ml、排水法 |
| `trySolidMeta` (extended) | 25 | 圓柱、球、三角錐 |
| `tryPiePercent` | 40 | 100%、佔 X%、扇形概念 |
| `trySpeedRate` / `tryTimeConvert` | 35 | 每小時行、小時=分鐘 |
| `tryDecimalMoneyWord` | 28 | 小數金錢應用 |
| `tryImproperMixed` | 17 | 假分數→帶分數 |

Regenerate report:

```bash
python3 scripts/visual_coverage.py
bash scripts/check_visual_coverage.sh
```

## CI

```bash
node scripts/smoke_phase_l_wave12.js
node scripts/smoke_phase_aa_launch.js
node scripts/smoke_phase_aa_dogfood.js
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```

## Remaining (manual only)

| Item | Owner |
|------|-------|
| TestFlight upload + 5-family dogfood | PM |
| ASC metadata + 7-day trial live | Release |
| 3300 Q import on Owner Mac | Content |
| App Store submit | Release |

## Next: Phase AD

Interactive CPA expansion (10 units) per CEO panel pedagogy depth.
