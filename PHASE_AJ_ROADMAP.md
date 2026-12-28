# Phase AJ Roadmap — Retention Loop + Visual-First Experiment (CEO Panel)

Execution after Phase AI merge. North star: **connect 30 interactive visuals to homepage daily loop + lightweight retention experiment**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AJ-1** | Loop Architect | Daily path visual nudge + visual-first A/B CTA | ✅ code |
| **AJ-2** | Streak | Daily quest task **19** — 睇互動 visual 30 秒 | ✅ code |
| **AJ-3** | Pedagogy Captain | `visual.html` 30s / click → quest complete (localStorage bridge) | ✅ code |
| **AJ-4** | Ship Captain | `smoke_phase_aj_retention.js` + CI | ✅ CI |

## AJ-1 — Daily Path Visual Nudge

When today's next-up unit is one of **30** interactive CPA units:

| Surface | Behaviour |
|---------|-----------|
| `#dailyPathCard` | Text nudge + link to `unitN/visual.html?from=daily` |
| A/B experiment `hkc_exp_visual_first_v1` | Variant **B** shows「📺 先睇 visual」button **before**「▶ 開始學習」 |
| Event | `EventTracker.log('exp_visual_first', { variant })` on bucket assign |

## AJ-2 — Quest Task 19

| Field | Value |
|-------|-------|
| Task ID | **19** |
| Title | 睇互動 visual 30 秒 |
| linkType | `interactiveVisual` → today's next-up `visual.html?from=quest` |
| Bias | Included when next-up unit has `data-ad-interactive` visual |

## AJ-3 — Visual Page Completion

`UnitCommon.setupInteractiveVisualQuest()` on interactive `visual.html`:

- First click on `#visualDemo`, **or** 30 seconds on page
- Writes `hkc_dq_visual19_<date>` → flushed on next `DailyQuest.refreshUI()`

## CI

```bash
node scripts/smoke_phase_aj_retention.js
node scripts/smoke_phase_hr_retention.js   # carry-over
bash scripts/check_static.sh
```

## Next: Phase AL

Platform consistency + CI hardening per CEO panel.
