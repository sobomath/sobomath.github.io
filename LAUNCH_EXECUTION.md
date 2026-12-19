# CEO Launch Execution Checklist

> Build **8** · Branch `cursor/ceo-launch-execution-b270`  
> North star (90 days): **500 paid subs · M3 retention ≥60%**

## P0 — Before App Store submit

| # | Task | Owner | Verify |
|---|------|-------|--------|
| 1 | Merge CEO copy + weak-skill alignment PR | Eng | `node scripts/smoke_testflight_ux_clarity.js` |
| 2 | `bash scripts/testflight_gate.sh` → PASS | Eng | CI green |
| 3 | iPhone SE cold launch median ×3 <2.5s | Eng | **WAIVED** for current submit (`device-perf.json`) |
| 4 | Dogfood 5 families × 7 days (≥4/5 pass) | PM | **WAIVED** for current submit (`dogfood-cohort.json`) |
| 5 | ASC: HK$78 / HK$588 + **7-day yearly trial** live | Biz | App Store Connect |
| 6 | ASC: 6 screenshots (6.7" + 6.5" + 13" iPad) uploaded | Mkt | `docs/ASC_SCREENSHOTS.md` |
| 7 | GitHub Pages live (privacy + support URLs) | Eng | ASC_COPY links 200 OK |
| 8 | New App Store listing ID → set `MATH_GAMES_APP_ID` in `version-check.js` | Eng | **Done** id `6785965928`. In-app update banner still off (needs i18n). Parent-gated write-review links are live. |
| 9 | App Store submit evidence gate | Release captain | `bash scripts/app_store_submit_gate.sh` |

Row 9 is documented in [`APP_STORE_SUBMIT_GATE.md`](APP_STORE_SUBMIT_GATE.md).
Teacher sample, dogfood, and physical-device perf evidence are **owner-waived**
for the current submit (`status: waived`); automated QA gates still apply.

## Copy SSOT (free vs PRO)

| Feature | Free | PRO |
|---------|------|-----|
| 41 units | ✅ all open | ✅ |
| Daily energy | Start 15 · daily +15 (max 15) · pass +2 · low-energy quest +5 | Unlimited |
| Mock exam | 10 Q free | Timed 20–35 Q by year |
| Adaptive review | 1×/day | Unlimited |
| Parent weak skills | All names + first practice link | All links + prep/export |
| Pricing | — | HK$78/mo · HK$588/yr (≈$49/mo) · 7-day trial |
| Energy (free) | — | Start 15 · daily +15 · cap 15 · pass +2 |

## TestFlight KPI targets

| Metric | Target |
|--------|--------|
| D1 retention | ≥45% |
| D7 retention | ≥20% |
| Parent dash open (active users) | ≥30% |
| Paywall open → trial start | ≥8% of dash viewers |
| Trial → paid | ≥35% |
| Crash-free sessions | ≥99.5% |

## Launch windows

| Window | When | Message |
|--------|------|---------|
| Soft launch | Now–Aug | 暑假預習 · 小五升小六銜接 |
| Primary | Sep–Nov | 呈分試備戰 · 弱項報告 |
| Secondary | Feb–Mar | 小六下呈分試衝刺 |

## Post-submit (week 1)

- [ ] Monitor App Review notes (subscription disclosure, EDB disclaimer)
- [x] Enable `MATH_GAMES_APP_ID` when listing approved (`6785965928`; update banner still off)
- [ ] Track trial starts from `parent_dash` / `parent_weak_skills` paywall sources
- [ ] First 20 reviews: reply within 48h (support@)
