# Phase Z Roadmap — Retention + CPA Complete (CEO Panel → 9.5)

Execution after Phase Y merge on `main`. North star: **41× Day 1 CPA depth + retention loop polish + import-ready for 3300 Q**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **Z-1** | Loop Architect | Retention polish — concept nudge on 今日主線 + quest task 18 | ✅ code |
| **Z-2** | Content & Parent Moat | 3300 Q import pipeline (`--scan` / `--validate` + smoke) | ✅ doc + CI |
| **Z-3** | Content & Parent Moat | CPA sweep **41/41** concept pages (`concept_cpa.json` + patch) | ✅ code |
| **Z-4** | Ship Captain | Phase Z smokes + `check_static` wiring | ✅ CI |

Completes deferred **Y-4** (CPA on every unit Day 1 concept gate destination).

## Z-1 — Retention Polish

| Change | File |
|--------|------|
| 今日主線 concept nudge when Day 1 + gate pending | `daily-path.js` |
| Quest task **18** — 完成概念頁 | `daily-quest.js` |
| `isConceptGatePending()` + auto-complete quest on gate | `unit-common.js` |

Manual (unchanged from Phase X):

- TestFlight dogfood 5×7 — [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md)
- SE perf sign-off — [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md)
- 今日主線 reminders on device — Phase X-4 native bridge

## Z-2 — 3300 Q Import (Owner Mac)

Run on Owner Mac with `~/Downloads/install_bundle`:

```bash
python3 scripts/import_install_bundle.py --scan
python3 scripts/import_install_bundle.py --validate
python3 scripts/import_install_bundle.py --dry-run
python3 scripts/import_install_bundle.py
```

See [`IMPORT_BUNDLE.md`](IMPORT_BUNDLE.md). After import, re-run Wave 11 coverage + raise bank floor in `smoke_phase_o_golden.js` to **≥3000**.

Current repo bank: **2231** questions (pre-import).

## Z-3 — CPA Sweep (Y-4 Complete)

| Tier | Units | Action |
|------|-------|--------|
| Gold (existing) | 1–8 | Already had `CPA 三層學習法` |
| Patched | 9–41 | `scripts/patch_concept_cpa.py` + `data/concept_cpa.json` |

Regenerate CPA data:

```bash
python3 scripts/gen_concept_cpa_data.py
python3 scripts/patch_concept_cpa.py
```

Fixes: unit 22 concept title (was wrongly labelled unit 21).

## CI

```bash
node scripts/smoke_phase_z_concept.js
node scripts/smoke_phase_z_retention.js
node scripts/smoke_phase_z_import.js
bash scripts/check_static.sh
```

## Next: Phase AD

See CEO panel: interactive CPA on 10 priority units.
