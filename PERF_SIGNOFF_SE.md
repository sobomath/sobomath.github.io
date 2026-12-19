# iPhone SE Performance Sign-off (Phase E1)

Use this checklist before filling real numbers in [`PERF_BASELINE.md`](PERF_BASELINE.md) and shipping a TestFlight build.

For build 64, preserve all three raw runs and their HTTPS evidence links in
[`release-evidence/build-64/device-perf.json`](../release-evidence/build-64/device-perf.json).
The App Store submit checker recomputes both medians from those runs; a copied
summary row in `PERF_BASELINE.md` is not sufficient release evidence.

## Prerequisites

- **Device:** iPhone SE (3rd gen) or iPhone 12 mini (same class)
- **Build:** Release or TestFlight (Debug on device is OK for smoke, not for final sign-off)
- **State:** Delete app → reinstall for cold-launch runs (or reboot + first launch after install)

## In-app tools

| Page | URL (in app) | Purpose |
|------|----------------|---------|
| **SE sign-off** | `perf-signoff.html` | Live metrics + copy baseline table row |
| **Diagnostics** | `diag.html` | Bridge / persistence checks + link to sign-off |

Open from Safari Web Inspector console on a connected Mac:

```javascript
location.href = 'perf-signoff.html';
```

Or add a temporary dev link; production builds reach sign-off via `diag.html`.

## Step-by-step

### A. Cold launch → map visible

1. Force-quit the app (swipe away from app switcher).
2. Launch the app from the home screen.
3. Wait until the brand splash finishes and the **unit map** is scrollable.
4. Open `perf-signoff.html` (or return if already open after step 3 on index).
5. Record **Cold launch → map visible** (target **&lt; 2.5 s**).
6. Note **Native viewDidLoad → sync** as a reference (does not include the 2.5 s splash).

Repeat **3 times**; use the **median** in `PERF_BASELINE.md`.

### B. TTFQ (day page → first question)

1. From the map, tap **Unit 1 → Day 1** (or any unit/day under test).
2. Wait until the first question UI is tappable (numpad or choices visible).
3. Return to `perf-signoff.html` and refresh (or use **pageshow** auto-refresh).
4. Record **Day page → first question** (target **&lt; 3.0 s**).

The app auto-starts the lesson (no separate 開始 tap on day pages). The metric equals **navigation to day page → first `QuizEngine` render**.

Repeat **3 times**; median into the baseline table.

### C. Copy sign-off row

1. On `perf-signoff.html`, enter **Build** and **Tester**.
2. Tap **📋 複製 baseline 表格列**.
3. Paste into `docs/PERF_BASELINE.md` under **Phase E — device sign-off**.

### D. QA access (Phase E4)

1. 首頁 → ⚙️ **設定** → 連點 **版本** 列 **5 次** → 出現 **TestFlight 測試** 區塊。
2. 開 **SE 效能簽收** 會自動啟用 day 頁 TTFQ 追蹤；完成後撳 **✓ 完成簽收** 關閉（減少 day 頁 JS）。

## Manual stopwatch (optional cross-check)

If automated marks look wrong:

1. Cold launch: stopwatch from icon tap → map scrollable.
2. TTFQ: stopwatch from day card tap → first answer control tappable.

Compare with `PerfEngine.snapshot()` in Web Inspector:

```javascript
PerfEngine.snapshot()
```

## Sign-off gate

| Check | Target | Pass? |
|-------|--------|-------|
| Cold launch → map visible | &lt; 2.5 s | |
| TTFQ (Unit 1 Day 1) | &lt; 3.0 s | |
| `bash scripts/check_static.sh` | PASS | |
| Conservative bank visual regression floor | ≥ 37% (`check_visual_coverage.sh`) | |
| CPA day visual policy | 231/231 (`sync_day_visual_boot.js --check`) | |
| `diag.html` bridge tests | all ✅ | |

Tester: __________ · Build: __________ · Date: __________

---

## Quick runbook（Mac + 真機 · 繁中）

在 Mac 終端機：

```bash
cd ~/math-games-ios
bash scripts/run_se_perf_signoff.sh
```

在 **iPhone SE**（Release / TestFlight build）：

1. **刪除 app → 重装**（每輪冷啟前）
2. 首頁 **⚙️ 設定 → 連點版本 5 次** → **TestFlight 測試 → SE 效能簽收**
3. **一輪量度：**
   - 完全關 app → 主畫面開 app → 等地圖可捲
   - 開 `perf-signoff.html` → **🔄 刷新**
   - **Unit 1 → Day 1** → 等第一題 numpad 可點
   - 返回 sign-off 頁 → **🔄 刷新** → **➕ 記錄本次運行**
4. **重複 3 輪** → 第 4 區應顯示 **✅ PASS**
5. 填 **Build / Tester** → **📋 複製 median 列**

回到 Mac，把 median 寫入 repo：

```bash
pbpaste | node scripts/patch_perf_baseline_signoff.js --from-stdin
node scripts/patch_perf_baseline_signoff.js --check
# Also record all 3 raw runs in release-evidence/build-64/device-perf.json.
git add docs/PERF_BASELINE.md docs/DOGFOOD_SIGNOFF.md
git commit -m "docs: iPhone SE median ×3 perf sign-off (build X)"
```

若無剪貼簿，用手動秒數：

```bash
node scripts/patch_perf_baseline_signoff.js \
  --map 2.18 --ttfq 2.74 \
  --build "1.0.0 (5)" --tester "Ryan" \
  --device "iPhone SE (3rd gen)" --date $(date +%Y-%m-%d)
```

## CI proxy (not a substitute for SE)

Simulator numbers in `PERF_BASELINE.md` (~2.0 s cold, ~2.6 s TTFQ) remain **proxy only** until this SE sheet is completed.
