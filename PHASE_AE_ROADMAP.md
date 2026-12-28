# Phase AE Roadmap — Parent Trust (CEO Panel → 9.3)

Execution after Phase AD merge on `main`. North star: **parent dashboard depth + assessment trust loop** (mock exam → BKT → parent report).

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AE-1** | Parent Moat | `assessment-trust.js` — BKT + mock + CPA snapshot | ✅ code |
| **AE-2** | Parent Moat | Deepen overlay `ovRenderParent()` — BKT chips, mock trend, CPA | ✅ code |
| **AE-3** | Trust Captain | Homepage `trust-strip` + hero mock score | ✅ code |
| **AE-4** | Trust Captain | Mock exam summary → `parent_report.html` CTA | ✅ code |
| **AE-5** | Ship Captain | `smoke_phase_ae_parent.js` | ✅ CI |

## AE-1 — Assessment Trust Engine

`engine/assessment-trust.js`:

| API | Purpose |
|-----|---------|
| `trustSnapshot()` | BKT attempts, mock last/trend, CPA count, trust chips |
| `lastMockSession()` | Reads `hkc_mock_exam_last` |
| `conceptDoneCount()` | CPA Day 1 completion count |

## AE-2 — Parent Overlay Depth

`index.html` `ovRenderParent()` now shows:

- BKT mastered / weak stat cards (when data exists)
- Weak skill chips with **再練 3 題 → X%** projection
- Mock exam score + trend line
- CPA concept progress (N / 41)
- CTAs: 完整報告 · 模擬測驗

## AE-3 — Homepage Trust Strip

Dynamic `#trustStrip` chips:

- 🧠 BKT N 題實測
- 📝 模擬 X%
- 📖 CPA N 單元

Fallback: 教育局課程 · 實時報告 · 本地保密

## AE-4 — Assessment Trust Loop

```
mock_exam.html (finish)
    → recordSession + parent_report CTA
    → parent_report.html (mock readiness + BKT)
    → index trust-strip + parent overlay refresh
```

## CI

```bash
node scripts/smoke_phase_ae_parent.js
bash scripts/check_static.sh
```

## Next: Phase AG

Interactive CPA Wave 2 (10 → 20 units) per CEO panel.
