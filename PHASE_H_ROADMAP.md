# Phase H Roadmap (Retention + Visual Wave 6 → 8.5)

Phase H delivers **Duolingo-class retention** (HR) and continues visual depth (HV6).

| Agent | Item | Scope | Status |
|-------|------|--------|--------|
| **Path** | HR-1 | BKT weakest skill → `daily-path.js` CTA + map next-up | ✅ |
| **Streak** | HR-2 | Weekly streak repair (3-question micro-lesson) | ✅ |
| **Path** | HR-3 | Daily quest bias toward BKT weak skills | ✅ |
| **Economy** | HR-5 | Energy second funnel: quest → +5⚡ when depleted | ✅ |
| **Economy** | HR-4 | PRO 7-day trial (StoreKit intro offer) | ✅ |
| **Visual** | HV6 | 54% → 60% bank attach (Unit 1 mul, decimal NL) | ✅ |
| **Trust** | H0 | SE perf sign-off + TestFlight QA | ⏳ manual (auto gate ✅) |
| **UX** | H2 | Homepage IA — merge quest into daily-path, trim quick row | ✅ |

## HR — Retention (Duolingo Agents)

### HR-1 Smart Daily Path
- `DailyPath.getBktRecommend()` uses `MasteryEngine.getDueSkills(1)` + `SkillLinks.practiceUrl`
- Falls back to linear next-up when no BKT data
- Map `next-up` highlights BKT weak unit (`home-map.js`)

### HR-2 Streak Repair
- `StreakEngine.canRepair()` / `completeRepair()` — once per ISO week
- Banner on daily-path card → `review.html?streakRepair=1` (3 questions, ≥60% saves streak)

### HR-3 Quest ↔ BKT
- `pickDailyTasks()` forces task 1 + 16 when BKT weak skill exists

### HR-4 PRO 7-day trial
- `SubscriptionManager.getProductInfoJSON()` exposes `yearlyTrialEligible`, `yearlyTrialDays`, intro offer mode
- Paywall yearly plan: **7 日免費試用** ribbon + CTA; legal copy mentions auto-renew
- `pro-lock.js` prompts use trial CTA when eligible
- **App Store Connect:** add **Free Trial (7 days)** introductory offer on `com.kwokwaiyeung.mathgames.yearly`

```bash
node scripts/smoke_phase_hr4_trial.js
```

### HR-5 Energy funnel
- `EnergyEngine.grantQuestBonus()` — +5⚡ when depleted and ≥1 quest done today
- Triggered on `DailyQuest.markComplete()`; button in energy modal

### CI
```bash
node scripts/smoke_phase_hr_retention.js
```

## HV6 Visual Wave 6 (done)

- **Unit 1 mul** (`tryMul`): `計算：A × B` → `vertical` 直式 (large) or `shape_grid` array (small)
- **Decimal NL** (`tryDecimalPlaceValue`, `tryDecimalRead`, `tryDecimalSub`, `tryIntAddNl`)
- **Fraction decimal** (`tryDecimalToFraction`, `tryPercentToDecimal`) on fraction_bar units
- CI floor **58%** + `smoke_phase_hv6_visual.js`

```bash
node scripts/smoke_phase_hv6_visual.js
bash scripts/check_visual_coverage.sh   # floor ≥58%
python3 scripts/visual_coverage.py
```

## H2 Homepage IA (done)

- Collapse **今日任務** into expandable panel under **今日學習** (`#dpQuestPanel`)
- Remove duplicate quest row + standalone card below map
- Remove **home-stats** strip (streak/units already in header + daily-path status)
- **home-quick** trimmed to 3 tiles (複習 · 成長 · 模擬測驗); 數寶 via bottom nav only

```bash
node scripts/smoke_phase_h2_home_ia.js
```

## H0 TestFlight gate (auto + manual)

Automated wiring verified in CI; **iPhone SE profiling remains manual**.

```bash
bash scripts/testflight_gate.sh          # preflight + check_static + golden + H0 smoke
node scripts/smoke_phase_h0_testflight.js
```

Manual checklist: [`docs/PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md) · [`docs/TESTFLIGHT_QA.md`](TESTFLIGHT_QA.md)

| Step | Owner | Status |
|------|-------|--------|
| CI + perf wiring smoke | auto | ✅ |
| SE cold launch + TTFQ ×3 median | device QA | ⏳ |
| Fill `PERF_BASELINE.md` row | device QA | ⏳ |
| ASC 7-day trial on yearly SKU | App Store Connect | ⏳ |
| Xcode Archive → TestFlight | release | ⏳ |
