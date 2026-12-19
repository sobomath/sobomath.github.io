# Phase E Roadmap (TestFlight-ready → 8.3)

Phase E closes the gap from **7.9** (post-D) to **8.3** TestFlight-ready: real-device perf sign-off, percent-unit visuals, CI gates, and production-safe instrumentation.

| Item | Scope | Status |
|------|--------|--------|
| **E1** | SE perf sign-off — `perf-engine.js`, `perf-signoff.html`, native timing, docs | ✅ |
| **E2** | Unit 29 L4–5 + Unit 30 L4–6 → `pie_chart` (~45% session) | ✅ |
| **E3** | Visual pilot hardening — lazy-load assets, unit 27–28 L4+ density, CI smoke | ✅ |
| **E4** | TestFlight gate — deferred perf on day pages, QA tools unlock, sign-off session | ✅ |

## E1 — SE real-device sign-off

- **Goal:** Fill `docs/PERF_BASELINE.md` with real iPhone SE numbers before TestFlight.
- **Tools:** `perf-signoff.html`, `diag.html` link, `PerfEngine.copySignoff()`.
- **Targets:** Cold launch → map **&lt; 2.5 s**; TTFQ **&lt; 3.0 s** (median × 3).

See [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md).

## E2 — Unit 29/30 visual pilot

- **Goal:** Upper percent levels use part-whole `pie_chart`, not pure drill.
- **Runtime:** `applyPhaseE2VisualPilot()` in `unit-day.js` (pages still boot `visualMode:'none'`).
- **Coverage:** Unit 29 L4–5; Unit 30 L4–6 (L6 mastery via `phaseEVisualForce`).

## E3 — Visual pilot hardening

- **Lazy assets:** `ensureVisualAssets()` loads `number-line.js` / `pie-chart.js` when pilots enable visuals (trimmed day bundles).
- **Decimal density:** `applyPhaseE3VisualPilot()` — units 27–28 L4+ keep `number_line` but `visualCountPct ≥ 0.45`.
- **CI:** `scripts/smoke_phase_e_visual.js` in `check_static.sh` asserts E2/E3 question assembly.

## E4 — TestFlight production gate

- **Deferred perf:** `perf-engine.js` on day pages only when `sessionStorage.hkc_perf_signoff`, `?perf=1`, or `__isDevBuild`.
- **Sign-off session:** Opening `perf-signoff.html` enables TTFQ tracking; **完成簽收** clears it.
- **QA access:** Settings → tap **版本** 5× → **TestFlight 測試** (perf-signoff + diag links).

## Verification

```bash
bash scripts/check_static.sh
node scripts/smoke_phase_e_visual.js
```

On device: Settings → 版本 ×5 → SE 效能簽收 → cold launch + Unit 1 Day 1 → copy baseline row.

## Next (post-E)

- [x] Promote E2/E3 into `lesson_specs.json` + unit27–30 golden HTML (`scripts/promote_phase_e_visuals.py`)
- [x] Defer home non-critical JS + lazy `perf-engine` on index (`deferHomeEnhancements`)
- [ ] Fill SE column in `PERF_BASELINE.md` from real device runs
- [ ] Act on perf misses if SE sign-off exceeds targets
