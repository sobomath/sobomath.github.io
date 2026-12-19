# Phase X Roadmap — Ship Gate (CEO Panel → 9.15)

Execution after Phase S–W merge on `main`. North star: **TestFlight-ready build** with device sign-off, dogfood process, ASC kit, and daily-main reminders.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **X-1** | Ship Captain | SE perf sign-off — median ×3 gate in `perf-signoff.html` | ✅ code |
| **X-2** | Loop Architect | TestFlight dogfood tracker (`TESTFLIGHT_DOGFOOD.md`) | ✅ doc |
| **X-3** | Content & Parent Moat | ASC launch kit (`ASC_LAUNCH_KIT.md`) | ✅ doc |
| **X-4** | Loop Architect | 今日主線 local notification stub | ✅ code |

## X-1 — iPhone SE Performance Sign-off

Manual (device required):

1. Delete app → reinstall (or reboot + first launch).
2. Open `perf-signoff.html` (Settings → version ×5 → **SE 效能簽收**).
3. Record cold launch + TTFQ **3 times** → tap **➕ 記錄本次運行**.
4. Median gate shows **✅ PASS** when map &lt; 2.5 s and TTFQ &lt; 3.0 s.
5. Tap **📋 複製 median 列** → paste into [`PERF_BASELINE.md`](PERF_BASELINE.md).

Automated helpers:

- `PerfEngine.recordSignoffRun()` / `signoffMedians()` / `isSignoffPass()`
- `scripts/smoke_phase_x_ship.js`

## X-2 — TestFlight Dogfood (5 × 7)

Use [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md):

- 5 families × 7 consecutive days
- Track: daily main line, quest 3/3, crash-free, parent report open
- Gate: ≥4/5 families complete week with no P0 bugs

## X-3 — App Store Connect Kit

Use [`ASC_LAUNCH_KIT.md`](ASC_LAUNCH_KIT.md):

- Screenshots checklist (6.7" + 5.4" SE)
- Description TC/SC templates
- SKU: `com.kwokwaiyeung.mathgames.yearly` — **7-day free trial**
- Privacy nutrition labels

## X-4 — 今日主線 Reminders

- `engine/reminder-engine.js` — permission + schedule bridge
- Settings → **🎯 今日主線提醒** (17:00 / 20:00)
- Native: `ViewController.swift` → `daily_main_*` notification IDs
- Cancels/reschedules when daily lesson task completes

## CI

```bash
node scripts/smoke_phase_x_ship.js
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```

## Remaining (manual only)

| Item | Owner |
|------|-------|
| SE median ×3 on real device | QA |
| TestFlight upload + 5-family dogfood | PM |
| ASC metadata + intro offer live | Release |

## Next: Phase Y — Content Moat

See CEO panel strategy: 3300 Q, Wave 11 visual 88%, interactive units 11/20/27.
