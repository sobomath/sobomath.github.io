# Phase G Roadmap (Ship Gate + Wave 5 → 8.5)

Phase G closes the **CEO panel gap** from product **8.05** toward **8.5**: TestFlight ship gate (Platform + Trust agents) and Visual Wave 5 (zero-coverage units).

| Agent | Item | Scope | Status |
|-------|------|--------|--------|
| **Platform** | G0-1 | `verify_testflight_branch.sh` → content-based (41 units, not deleted branch) | ✅ |
| **Platform** | G0-2 | `hermes_setup.sh` default branch → `main` | ✅ |
| **Visual** | G-W5 | Wave 5 parsers: 4N5/5N1/5A1/5S1/6M3/6M4/6M5 | ✅ |
| **Platform** | G-W5 CI | attach floor **52.5%** + smoke + zero-unit verify | ✅ |
| **Trust** | G0-3 | SE perf sign-off (`PERF_BASELINE.md`) | ⏳ manual |
| **Trust** | G0-4 | `TESTFLIGHT_QA.md` sign-off table | ⏳ manual |
| **Platform** | G0-5 | Merge release stack → `main` | ⏳ PR |

## G-W5 — Zero-coverage unit parsers

**Goal:** Clear all **7 units at 0% bank attach** (post-F3) and raise total attach **45.9% → 54%+**.

| Unit | Code | Parser | Visual |
|------|------|--------|--------|
| 5 | 4N5 | `tryArithOrder` | number_line (先乘 / 括號) |
| 15 | 5N1 | `tryPlaceValue` | number_line (數位 / 四捨五入) |
| 20 | 5A1 | `tryAlgebraBalance` | balance_scale |
| 24 | 5S1 | `tryCircleMeasure` | measure (半徑) |
| 34 | 6M3 | `tryCircleMeasure` | measure (直徑) |
| 35 | 6M4 | `trySpeedRate` | number_line |
| 36 | 6M5 | `tryCircleMeasure` | measure (半徑) |

### CI

```bash
node scripts/smoke_phase_g0_wave5.js
bash scripts/verify_phase_g0_zero_units.sh
bash scripts/check_visual_coverage.sh   # floor ≥52.5%
```

## G0 — TestFlight ship gate (manual)

1. Archive from **`cursor/fix-logo-loop-b270`** (or post-merge `main`)
2. iPhone SE ×3 → `perf-signoff.html` → fill `docs/PERF_BASELINE.md`
3. Complete `docs/TESTFLIGHT_QA.md` sign-off table
4. App Store Connect → TestFlight → internal QA

## Next (Phase G R — Retention)

- Smart daily path (BKT → homepage CTA)
- Streak repair micro-lesson
- PRO 7-day trial
