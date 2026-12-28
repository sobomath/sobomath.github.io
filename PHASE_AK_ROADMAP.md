# Phase AK Roadmap — Assessment Trust + Parent Report Depth (CEO Panel)

Execution after Phase AJ merge. North star: **close the trust loop from 30 interactive visuals → parent-facing assessment snapshot**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AK-1** | Trust Captain | Extend `assessment-trust.js` — interactive visual progress + `bktLearningUrl()` | ✅ code |
| **AK-2** | Parent Moat | `parent_report.html` trust snapshot section + weak-skill visual links | ✅ code |
| **AK-3** | Parent Moat | Homepage `ovRenderParent()` + share summary — interactive visual chip | ✅ code |
| **AK-4** | Pedagogy Captain | `unit-common.js` — persist `hkc_visual_uN` on 30s visual complete | ✅ code |
| **AK-5** | Ship Captain | `smoke_phase_ak_trust.js` + CI | ✅ CI |

## AK-1 — Assessment Trust Engine (extended)

`engine/assessment-trust.js`:

| API | Purpose |
|-----|---------|
| `interactiveVisualViewedCount()` | Units with `hkc_visual_uN` (30 interactive set) |
| `visualQuestDoneToday()` | Reads `hkc_dq_visual19_<date>` |
| `bktLearningUrl(skill, unitId)` | Routes weak skills to `visual.html?from=report` when interactive |
| `trustSnapshot()` | Adds 📺 visual N/30 + ✅ 今日 visual 任務 chips |

## AK-2 — Parent Report Depth

`parent_report.html`:

| Surface | Behaviour |
|---------|-----------|
| `#trustSnapshotSection` | BKT + mock + CPA + interactive visual trust chips |
| Weak-skill links | Interactive units → `unitN/visual.html?from=report` |
| Weekly plan | Step「先睇互動 visual 30 秒」when top weak unit is interactive |
| Mock readiness | Weak skills link to visual or practice |

## AK-3 — Homepage Parent Overlay

`ovRenderParent()` shows **📺 互動 CPA visual** box (N/30 explored + today's quest).

`ovShareReport()` includes mock score + visual progress lines.

## AK-4 — Visual View Tracking

`UnitCommon.setupInteractiveVisualQuest()` on complete:

```
hkc_visual_u{unitId} = timestamp
```

Feeds `AssessmentTrust.interactiveVisualViewedCount()`.

## CI

```bash
node scripts/smoke_phase_ak_trust.js
node scripts/smoke_phase_ae_parent.js   # carry-over
bash scripts/check_static.sh
```

## Next: Phase AM

Content depth + retention experiments per CEO panel.
