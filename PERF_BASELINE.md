# Performance Baseline (Phase 0 → Phase AF)

Automated budgets run in CI via `scripts/check_static.sh`. Device profiling uses the methodology below.

## Day page (`unit1/day1.html`) — Sprint U / Phase AF

| Metric | Value | Budget |
|--------|-------|--------|
| Sync `<script>` count | **26** | ≤28 (`smoke_cold_start.js`) |
| Critical-path JS | **~476 KiB** | ≤575 KiB CI (`check_size_budget.js`) |
| Total JS bundle | **~779 KiB** | ≤781 KiB (`check_size_budget.js`) |
| Player JS on day pages | **4 KiB** (`player-core-lite.js`) | — |

## Home map (`index.html`) — Phase AF LCP defer

| Metric | Before AF | After AF | Notes |
|--------|-----------|----------|-------|
| Sync tail scripts (loop bundle) | **11** blocking | **0** — `deferHomeLoopScripts()` | Loads after `PerfEngine.markMapVisible()` |
| Sync head scripts | storage-bridge, tts, home-map | unchanged | Map paints before mastery/daily-path |
| Enhancement scripts | deferred | deferred | sfx / evolve-fx / version-check via `deferHomeEnhancements()` |

Phase AF goal: reduce **map-visible** blocking JS on cold home launch; day-page budgets unchanged.

## Home map (`index.html`) — Phase D (historical)

| Metric | Before D3 | After D3 | Notes |
|--------|-----------|----------|-------|
| Inline map JS in `index.html` | ~460 lines | **`home-map.js` (~463 lines)** | Map path extracted; index still hosts player/social shell |
| Legacy pet DOM | hidden strip + overlays | **removed** | Sobo-only; `updatePetWidget` stubbed |

## Phase C — sync

| Change | Impact |
|--------|--------|
| `documentStart` UserDefaults → `localStorage` sync | Removes empty-roster race before `player-core-lite` init |

## Device profiling (manual sign-off)

Record on **iPhone SE (3rd gen)** or **iPhone 12 mini** using **`perf-signoff.html`** (see [`docs/PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md)):

| Metric | Target | Phase D recorded (sim proxy — re-measure on SE) | Phase E SE sign-off | Phase AF device (median ×3) |
|--------|--------|--------------------------------------------------|---------------------|------------------------------|
| Cold launch → map visible (`body.ready`) | < 2.5 s | **~2.0 s** (iPhone 15 sim, M-series Mac, Debug) | _pending — use perf-signoff.html_ | _pending — Owner Mac + SE_ |
| Tap Unit 1 Day 1 → first question interactive (TTFQ) | < 3.0 s | **~2.6 s** (sim proxy; CI critical path 476 KiB) | _pending — use perf-signoff.html_ | _pending — median gate_ |
| WKWebView main-thread JS parse (day1) | note in Instruments | **476 KiB** critical / 775 KiB total JS | — | — |
| Native viewDidLoad → data sync | reference | — | _auto via `window.__perfNative.viewDidLoadToSyncMs`_ | — |

**How to measure (Phase AF — same as Phase E)**

1. Clean install → cold launch → open `perf-signoff.html` after map visible.
2. Navigate to Unit 1 Day 1 → return to sign-off page for TTFQ.
3. Tap **📋 複製 baseline 表格列** → paste into the **Phase AF device** column above.
4. Repeat 3×; record **median**.

Tester: __________ · Build: __________ · Date: __________

## Phase E — instrumentation

| Component | Role |
|-----------|------|
| `ViewController.swift` | Injects `window.__perfNative.viewDidLoadToSyncMs` at sync |
| `perf-engine.js` | Marks `mapVisible`, `dataSynced`, `ttfq`; formats baseline row |
| `perf-signoff.html` | SE checklist UI + clipboard export |
| `quiz-engine.js` | Calls `PerfEngine.markTTFQ()` on first question render |
| `unit-day.js` | Runtime pilots (B/D/E2/E3) when `visualMode:'none'`; golden HTML is source of truth |
| `scripts/promote_phase_e_visuals.py` | Post-E: bake promoted visuals into unit27–30 day pages |
| `index.html` | Phase AF: `deferHomeLoopScripts()` after map visible; lazy perf-engine |

## CI tools

```bash
node scripts/smoke_cold_start.js
node scripts/check_size_budget.js
node scripts/smoke_phase_af_launch.js
node scripts/trim_day_visuals.js --check
bash scripts/check_static.sh
```

## UI persistence tests (Phase C1 / D4)

```bash
# Xcode: Product → Test (Debug, iPhone simulator)
# MathGamesUITests.testPlayerRosterPersistsAfterRelaunch
# MathGamesUITests.testUnitScorePersistsAfterRelaunch
```
