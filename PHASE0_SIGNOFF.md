# Phase 0 Sign-off — Launch Trust Gate

Phase 0 delivers **product narrative consistency**, **legacy pet path removal**, **bank metadata QA**, and **perf/doc baselines** before TestFlight.

## Deliverables

| # | Task | Owner | Status |
|---|------|-------|--------|
| P0-1 | README + docs aligned (41 units, StoreKit 2, no AI grading) | Delta | ✅ |
| P0-2 | `pet_room.html` → redirect `sobo.html`; daily quest links updated | Alpha | ✅ |
| P0-3 | Index: tap pet → sobo; defer `player-core.js` to `window.load` | Alpha / Epsilon | ✅ |
| P0-4 | Swift notification copy → math/Sobo (no Chinese-learning fork) | Epsilon | ✅ |
| P0-5 | QA objective mismatch < 5% (`test_objective_qa.js`) | Gamma | ✅ CI |
| P0-6 | `normalize_bank_objectives.py` reads `lesson_specs.json` | Gamma | ✅ |
| P0-7 | `PERF_BASELINE.md` + TestFlight Phase 0 checklist | Epsilon | ✅ template |
| P0-8 | Merge Wave 5 #106–#110 | Epsilon | ⏳ user action |

## Verification

```bash
bash scripts/check_static.sh
node scripts/test_objective_qa.js
python3 scripts/normalize_bank_objectives.py --dry-run
```

## Sign-off

| Role | Name | Date | Notes |
|------|------|------|-------|
| Engineering | | | CI green |
| Content QA | | | objective < 5% |
| Product | | | narrative reviewed |
| TestFlight | | | PERF_BASELINE TTFQ filled |
