# Phase AF Roadmap — Launch Polish (CEO Panel → 8.7 → 8.9)

Execution after Phase AE merge on `main`. North star: **TestFlight-ready docs + homepage LCP defer + automated launch gate**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AF-1** | Ship Captain | `PERF_BASELINE.md` + `TESTFLIGHT_QA` Phase AF section | ✅ doc |
| **AF-2** | Ship Captain | `README.md` synced to Phase AE metrics | ✅ doc |
| **AF-3** | Ship Captain | `smoke_phase_af_launch.js` + `testflight_gate.sh` wiring | ✅ CI |
| **AF-4** | Platform | `deferHomeLoopScripts()` on `index.html` — map-first LCP | ✅ code |

## AF-4 — Homepage LCP Defer

Sync-blocking scripts removed from `index.html` tail; loaded after map visible:

| Deferred bundle | Scripts |
|-----------------|---------|
| **Home loop** | hk-date, energy, streak, mastery, assessment-trust, sobo, event-log, reminder, daily-path, daily-quest, subscribe-cta |
| **Enhancements** | sfx, evolve-fx, coin-burst, reward-helper, version-check (unchanged) |

Boot order: `showBody()` → `PerfEngine.markMapVisible()` → `deferHomeLoopScripts()` → `bootHomeLoopUI()` → parent hero / 今日學習 refresh.

## AF-1 — Manual Sign-off (Owner device)

Still required before App Store submit:

1. [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md) — iPhone SE median ×3 via `perf-signoff.html`
2. [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md) + [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md)
3. Paste median row into [`PERF_BASELINE.md`](PERF_BASELINE.md) Phase AF device column

## CI

```bash
node scripts/smoke_phase_af_launch.js
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```

## Next: Phase AH

Retention experiments + daily loop polish per CEO panel.
