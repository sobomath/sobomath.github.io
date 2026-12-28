# Phase N–R Roadmap (CEO Plan → 8.5+)

Execution after Phase I–M merge on `main`.

| Phase | Agent | Scope | Status |
|-------|-------|--------|--------|
| **N** | Loop + Platform | Legacy mini-game retire, TestFlight docs | ✅ code |
| **O** | Curriculum | Bank QA, golden attach gates | ✅ code |
| **P** | Mastery | CAT-lite placement, CPA concept gate | ✅ |
| **Q** | Visual | Wave 9 HV9 → **75%+** attach | ✅ |
| **R** | Quest + Parent | Mock trends, weekly plan, email export | ✅ |

## Phase N — Ship & Trust

- `HKC_LEGACY_GAMES = false` — mini-games hidden; daily quest tasks 10–12 math-only
- `scripts/smoke_phase_n_ship.js`
- Manual: [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md), [`TESTFLIGHT_QA.md`](TESTFLIGHT_QA.md), ASC 7-day trial

## Phase O — Content Depth

- Bank total **≥ 2208** (target 3300 via Mac `import_install_bundle`)
- `scripts/check_bank_duplicates.js` — ≤5 units with >3 duplicate stems
- `scripts/smoke_phase_o_golden.js` — units 6/16/31/40 golden attach

## Phase P — Pedagogy II

- `PlacementEngine` CAT-lite: 12–15 adaptive items from P4/P5/P6 pool
- `UnitCommon.maybeRedirectConceptGate` — Day 1 → concept.html before quiz
- `scripts/smoke_phase_p_pedagogy.js`

## Phase Q — Visual Wave 9

- Parsers: `tryDecimalSubBare`, `tryCompoundArith`, `tryBarConcept`, `tryLineConcept`, `tryBalanceWord`, volume cube s≤20
- Attach **76.4%** (1687/2208); CI floor **75%**
- `scripts/smoke_phase_l_wave9.js`

## Phase R — PRO & Parent Moat

- `ExamEngine.sessionHistory()` — last 8 mock sessions + trend in parent report
- Parent report: 本週三步行動計劃, free top-2 weak skills + practice link
- `CloudSyncStub.emailParentSummary()` — mailto weekly digest
- `scripts/smoke_phase_r_parent.js`

## Remaining (manual)

| Item | Owner |
|------|-------|
| iPhone SE perf sign-off | Device QA |
| `import_install_bundle` → 3300 Q | Content (Mac) |
| ASC intro offer live | Release |
| Cloud sync real upload endpoint | Platform |

```bash
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```
