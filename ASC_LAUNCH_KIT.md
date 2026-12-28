# App Store Connect Launch Kit (Phase X-3)

Checklist before submitting for App Review (after TestFlight dogfood PASS).

## Subscription (PRO)

| Item | Value |
|------|-------|
| Product ID (yearly) | `com.kwokwaiyeung.mathgames.yearly` |
| Intro offer | **7-day free trial** |
| Free tier | Daily energy (首日 15 · 每日 +15，最高 15；通關 +2；retries free), mock exam 10 Q, all weak-skill names + first direct practice link |
| PRO tier | Unlimited energy, skip-ahead, timed mock exam (20–35 Q by grade), all weak-skill direct links + prep/export tools |

## Screenshots (6.7" + 6.5" + 13" iPad)

1. Home map + **今日學習** + Sobo  
2. Day quiz + visual + hearts  
3. Sobo pet + streak  
4. Parent report weak skills  
5. Mock exam (10 free · PRO 20–35 · not official)  
6. Unit 16 common-denominator bakery (P1 recapture: script + voice chips)  

## Pre-submit

```bash
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```

Sign-off: __________ · ASC submit date: __________

## Phase AA — App Store submit gate

Before **Submit for Review**:

| Check | Command / doc |
|-------|----------------|
| Full launch gate | `bash scripts/testflight_gate.sh` |
| GitLab `launch-gate` job | green on release branch |
| Dogfood sign-off | [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md) ≥4/5 families |
| Conservative bank visual regression floor | ≥ **41%** (`bash scripts/check_visual_coverage.sh`) |
| CPA day visual policy | **231/231** pages (`node scripts/sync_day_visual_boot.js --check`) |
| Wave 12 parsers | `node scripts/smoke_phase_l_wave12.js` |

**App Store Connect:** confirm 7-day free trial on `com.kwokwaiyeung.mathgames.yearly` is **Ready to Submit**.

Phase AA release captain sign-off: __________ · Date: __________
