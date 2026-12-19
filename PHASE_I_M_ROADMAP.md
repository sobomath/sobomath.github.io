# Phase I–M Roadmap (CEO Plan → 8.5)

Execution of the cross-company CEO panel plan after Phase H.

| Phase | Agent | Scope | Status |
|-------|-------|--------|--------|
| **I** | Platform + Trust | H0 TestFlight gate, merge to `main` | ✅ auto |
| **J** | Content | Mock exam → parent report readiness | ✅ |
| **K** | Pedagogy | Cold-start BKT + hint ladder | ✅ |
| **L** | Visual | Wave 7 (64%) + Wave 8 HV8 (68%+) attach | ✅ |
| **M** | Retention | Sobo daily quest + streak repair celebration | ✅ |

## Phase I — Ship

- `scripts/testflight_gate.sh` + `smoke_phase_h0_testflight.js`
- Manual: [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md), ASC 7-day trial, Xcode Archive

## Phase J — Mock exam report

- `ExamEngine.recordSession` stores `weakSkills` + `strands`
- `parent_report.html` → **呈分試模擬測驗** section
- `scripts/smoke_phase_j_mock_report.js`

## Phase K — Pedagogy

- `MasteryEngine.seedColdStart()` from placement wrong answers / grade pick
- `QuizEngine` hint ladder: hint → step → heart (3 attempts)
- `scripts/smoke_phase_k_pedagogy.js`

## Phase L — Visual Wave 7 + Wave 8

- Wave 7: `tryDiv`, `trySolidMeta`, `tryStatsChartPick`, `tryEquationSolve` → **64%**
- Wave 8 HV8: `trySimplifyFraction`, `tryFractionWord`, `trySquareSide`, `tryMixMultiAdd`, `tryPieChartConcept`, extended `tryBalance` / `tryRectangle`
- Attach **72.8%** (1607/2208); CI floor **68%**
- `scripts/smoke_phase_l_wave7.js`, `scripts/smoke_phase_l_wave8.js`

## Phase M — Retention polish

- Daily quest task **6 餵數寶** back in rotation (~25% days)
- Streak repair: fanfare + TTS + animation on `review.html`
- `scripts/smoke_phase_m_retention.js`

## Remaining (manual / next wave)

| Item | Owner |
|------|-------|
| iPhone SE perf sign-off | Device QA |
| `import_install_bundle` → 3300 Q | Content (needs Mac bundle) |
| Attach 68% → 75% (Wave 9) | Visual |
| App Store Connect trial live | Release |

```bash
bash scripts/testflight_gate.sh
bash scripts/check_static.sh
```
