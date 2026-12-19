# Phase S–W Roadmap (CEO Plan → 9.5)

Execution after Phase N–R merge on `main`.

| Phase | Agent | Scope | Status |
|-------|-------|--------|--------|
| **S** | Ship & Revenue | Sobo 今日主線 hero, ship smoke, QA docs | ✅ code |
| **T** | Content | Unit 31 word-equation bank, micro-lessons.js | ✅ code |
| **U** | Visual Wave 10 | HV10 parsers → **82%+** attach, CI floor **80%** | ✅ code |
| **V** | Pedagogy III | Tier-1 visual flash, BKT projection chip, concept tracking | ✅ code |
| **W** | PRO & Platform | iCloud parent snapshot, 3⭐ celebration, mock export | ✅ code |

## Phase S — Ship & Revenue

- `daily-path.js` — 🎯 **今日主線** badge + Sobo pet hero on daily card
- `scripts/smoke_phase_s_ship.js`
- Manual: [`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md), [`TESTFLIGHT_QA.md`](TESTFLIGHT_QA.md)

## Phase T — Content Depth

- `engine/micro-lessons.js` — tier-1 hint copy per visual type
- Wired on day pages + `mock_exam.html`; consumed by `quiz-engine.js` tier-1 feedback
- Unit 31: +3 word-equation items (`u31_q061`–`063`, objective `6A1·文字方程`)
- `scripts/smoke_phase_t_content.js`

## Phase U — Visual Wave 10

- Parsers: `tryMulParen`, `tryBracketMul`, `tryDecimalMulTwo`, `tryDecimalDivDecimal`, `tryProtractorRead`, extended `tryBalanceWord`
- Attach **82.9%** (1831/2208); CI floor **80%**
- `scripts/smoke_phase_l_wave10.js`

## Phase V — Pedagogy III

- `quiz-engine.js` — tier-1 wrong answer flashes question visual + micro-lesson hint
- `MasteryEngine.projectMastery()` — parent report chip「再練 3 題可升至 X%」
- `parent_report.html` — concept gate completion count (CPA Day 1)
- `scripts/smoke_phase_v_pedagogy.js`

## Phase W — PRO & Platform

- `CloudSyncStub.saveParentSnapshot()` — native `saveString('hkc_parent_snapshot')`
- `unit-common.js` — enhanced 3⭐ celebration overlay
- `mock_exam.html` — PRO text report export (`mock-exam-report.txt`)
- `scripts/smoke_phase_w_pro.js`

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
python3 scripts/visual_coverage.py
```
