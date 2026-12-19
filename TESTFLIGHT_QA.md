# TestFlight QA Checklist

Use this sheet before each TestFlight build. All static gates should pass locally first:

```bash
bash scripts/check_static.sh
bash scripts/verify_all_golden.sh   # on main or golden branches
```

## Phase H — Retention (Duolingo Agents)

- [ ] `node scripts/smoke_phase_hr_retention.js` PASS
- [ ] 首頁 **今日學習** 顯示 🎯 弱項加強（有 BKT 數據時）
- [ ] 漏課 ≥2 天 → 連勝復修 banner → `review.html?streakRepair=1`
- [ ] 能量耗盡 + 完成 ≥1 每日任務 → +5⚡（每 day 一次）
- [ ] Daily quest 含「完成學習關卡」when BKT 弱項存在

## Phase H2 — Homepage IA

- [ ] `node scripts/smoke_phase_h2_home_ia.js` PASS
- [ ] **今日任務** 嵌在 **今日學習** 卡片內（點 **任務 x/3 ▾** 展開）
- [ ] 地圖下方無獨立 quest 卡片、無 **home-stats** 列
- [ ] **home-quick** 只有 3 格（複習 · 成長 · 模擬測驗）；數寶經 bottom nav

## Phase HR-4 — PRO 7-day trial

- [ ] `node scripts/smoke_phase_hr4_trial.js` PASS
- [ ] Paywall 年費方案顯示 **7 日免費試用** ribbon + CTA（eligible 時）
- [ ] App Store Connect 已設定 `com.kwokwaiyeung.mathgames.yearly` **Free Trial 7 days**
- [ ] 已用過 intro offer 的帳戶 → paywall 隱藏試用 UI、顯示標準年費價

## Phase H0 — SE perf sign-off (manual)

- [ ] `bash scripts/testflight_gate.sh` PASS（自動門）
- [ ] `node scripts/smoke_phase_h0_testflight.js` PASS
- [ ] [`docs/PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md) on **iPhone SE (3rd gen)**
- [ ] `perf-signoff.html` → cold launch **&lt; 2.5 s**, TTFQ **&lt; 3.0 s** (median of 3 runs)
- [ ] Paste baseline row into [`docs/PERF_BASELINE.md`](PERF_BASELINE.md)
- [ ] Settings → 版本 ×5 → **TestFlight 測試** → **SE 效能簽收** / **原生橋接診斷** 可開

## Phase G — Ship gate + Wave 5 visuals

- [ ] `bash scripts/verify_testflight_branch.sh` PASS (41 units, Unit 1 = 乘法(二))
- [ ] `node scripts/smoke_phase_g0_wave5.js` PASS
- [ ] Bank attach rate ≥ **75%** (`bash scripts/check_visual_coverage.sh`)
- [ ] Former 0% units (4N5, 5N1, 5A1, 5S1, 6M3–6M5) all > 0% attach
- [ ] [`docs/PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md) on **iPhone SE (3rd gen)**
- [ ] [`docs/PERF_BASELINE.md`](PERF_BASELINE.md) Phase E/G column filled
- [ ] Settings → 版本 ×5 → **TestFlight 測試** links work

## Phase E — Performance & visual pilot

- [ ] [`docs/PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md) completed on **iPhone SE (3rd gen)**
- [ ] `perf-signoff.html` → cold launch **&lt; 2.5 s**, TTFQ **&lt; 3.0 s** (median of 3 runs)
- [ ] `PERF_BASELINE.md` Phase E column filled (paste from sign-off clipboard)
- [ ] Unit **29** levels 4–5 show **pie_chart** visuals (~45% of session)
- [ ] Unit **30** levels 4–6 show **pie_chart** visuals (incl. mastery L6)
- [ ] Unit **27–28** levels 4+ show **number_line** visuals (~45% density) — E3
- [ ] `node scripts/smoke_phase_e_visual.js` PASS — E3 CI
- [ ] Settings → 版本 ×5 → **TestFlight 測試** links work — E4
- [ ] After sign-off, **完成簽收** clears day-page perf tracking — E4

## Phase 0 — Launch trust gate

- [ ] README / App Store 文案：**41 單元 · StoreKit 2 · 無 AI 批改**
- [ ] `pet_room.html` 開啟會跳轉 **數寶之家**（`sobo.html`）
- [ ] 首頁寵物區按鈕文案為 **進入數寶之家**
- [ ] 本地通知文案為 **數學 / 數寶**（非中文學習 fork 字句）
- [ ] `python3 scripts/qa_bank_report.py` → objective 不符 **< 5%**
- [ ] 填寫 [`docs/PERF_BASELINE.md`](PERF_BASELINE.md) 真機 TTFQ 表

## Cold start (Sprint U)

- [ ] Unit 1 Day 1 loads in **&lt; 3s** on iPhone SE class device
- [ ] Script count on day page ≤ **30** (see `scripts/smoke_cold_start.js`)
- [ ] Critical-path JS ≤ **575 KiB** budget

## Lesson loop (Sprint W)

- [ ] Hearts (❤️❤️❤️) visible on day/quiz pages
- [ ] Three wrong answers show **迷你補救課** panel; lesson still completable
- [ ] Mock exam **does not** show hearts (`useHearts: false`)
- [ ] Streak + daily XP still increment after pass

## Parent trust

- [ ] `parent_report.html` → weak skill cards link to correct **unit/day**
- [ ] Event export downloads valid JSON (`EventTracker.export()`)
- [ ] Sync stub button shows pending count (no network required)

## Spatial visuals (Sprint V)

- [ ] Unit 12 visual: tap left grid toggles split view
- [ ] Unit 13 visual: interactive direction grid
- [ ] Unit 37 visual: tap symmetry axis

## Leaderboard / league

- [ ] 🏅 **本週聯賽** tab shows tier + weekly XP bar
- [ ] Completing a lesson updates league XP

## Bank integrity (Sprint T)

- [ ] No `short_answer` types in P6 banks (`scripts/test_bank_types.js`)
- [ ] Golden unit contracts pass for units under test

## Native bridge

- [ ] Kill app mid-lesson → reopen → streak/mastery preserved (`storage-bridge.js`)
- [ ] TTS speaks question text on day page
- [ ] PRO paywall opens from mock exam (free tier)

## Sign-off

| Build | Date | Tester | Notes |
|-------|------|--------|-------|
|       |      |        |       |

## Phase S — Ship & Revenue

- [ ] `node scripts/smoke_phase_s_ship.js` PASS
- [ ] 首頁 **今日學習** 顯示 🎯 **今日主線** + 數寶 Sobo hero
- [ ] `bash scripts/check_visual_coverage.sh` PASS (保守 raw bank regression floor ≥ **37%**)

## Phase T — Content

- [ ] `node scripts/smoke_phase_t_content.js` PASS
- [ ] 答錯 tier-1 顯示 micro-lesson 提示 + 題目視覺閃現
- [ ] Unit 31 文字方程題 (`u31_q061`–`063`) 可練習

## Phase U — Visual Wave 10

- [ ] `node scripts/smoke_phase_l_wave10.js` PASS
- [ ] Visual parser regression report current (`python3 scripts/visual_coverage.py --check`)

## Phase V — Pedagogy III

- [ ] `node scripts/smoke_phase_v_pedagogy.js` PASS
- [ ] 家長報告 BKT 弱項 chip 顯示「再練 3 題可升至 X%」
- [ ] 家長報告顯示概念頁完成數（CPA）

## Phase W — PRO live

- [ ] `node scripts/smoke_phase_w_pro.js` PASS
- [ ] 3⭐ 通關 celebration 動畫
- [ ] PRO 模擬測驗完成 → **匯出報告** `.txt`
- [ ] 電郵週報觸發 `saveParentSnapshot`（stub）

## Phase X — Ship Gate

- [ ] `node scripts/smoke_phase_x_ship.js` PASS
- [ ] `perf-signoff.html` — median ×3 **PASS** (map &lt; 2.5s, TTFQ &lt; 3.0s)
- [ ] [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md) — ≥4/5 families × 7 days
- [ ] Settings → **今日主線提醒** toggles + notification permission flow
- [ ] [`ASC_LAUNCH_KIT.md`](ASC_LAUNCH_KIT.md) — screenshots + ASC metadata ready

## Phase AA — App Store Launch

- [ ] GitLab **`launch-gate`** job PASS (`bash scripts/testflight_gate.sh`)
- [ ] `node scripts/smoke_phase_aa_launch.js` PASS
- [ ] `node scripts/smoke_phase_aa_dogfood.js` PASS
- [ ] `node scripts/smoke_phase_l_wave12.js` PASS — 保守接圖不倒退，抽象題不強配無關圖片
- [ ] `node scripts/sync_day_visual_boot.js --check` PASS — 231/231 關符合 CPA visual policy
- [ ] [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md) filled — ≥4/5 families, 0 P0
- [ ] [`ASC_LAUNCH_KIT.md`](ASC_LAUNCH_KIT.md) Phase AA sign-off complete

## Phase AF — Launch Polish

- [ ] `node scripts/smoke_phase_af_launch.js` PASS
- [ ] `index.html` — map visible before home-loop scripts load (`deferHomeLoopScripts`)
- [ ] [`PERF_BASELINE.md`](PERF_BASELINE.md) Phase AF device column filled (SE median ×3)
- [ ] [`README.md`](../README.md) reflects Phase AE metrics (3094 Q · 93.9% visual · 10 interactive CPA)
- [ ] `bash scripts/testflight_gate.sh` includes Phase AF smoke

## Phase AC–AE (content stack)

- [ ] `node scripts/smoke_phase_ac_content.js` PASS — bank ≥ 3000
- [ ] `node scripts/smoke_phase_l_wave13.js` PASS — historical parser suite only; current release metric uses the conservative gate above
- [ ] `node scripts/smoke_phase_ad_interactive.js` PASS — **10/10** interactive CPA units
- [ ] `node scripts/smoke_phase_ae_parent.js` PASS — assessment trust loop
- [ ] App Store Connect → **Submit for Review** (after all above)
