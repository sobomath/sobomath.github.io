# TestFlight Dogfood Tracker (Phase X-2)

Use after `bash scripts/testflight_gate.sh` PASS and Xcode Archive → TestFlight upload.

## Cohort

| # | Family | Child grade | Device | Start date | End date | Complete? |
|---|--------|-------------|--------|------------|----------|-----------|
| 1 | | P4/P5/P6 | iPhone SE / mini | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |

**Duration:** 7 consecutive days per family.

## First-open moderated check (before Day 1 is marked complete)

Record facts, not impressions inferred by the tester:

| Child | App open → first math action (sec) | Nickname skipped? | Grade | Welcome 3Q score | First warm-up complete? | Can explain retry energy? | Overlay collision? | Mid-lesson energy stop? |
|---|---:|---|---|---:|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |
| 5 | | | | | | | | |

Add 3–7 more children for the 8–12 child usability gate in
`first-session-kidflow-scorecard.md`. Never write the child's real name here.

## Daily checklist (each family, each day)

| Check | Day 1 | Day 2 | Day 3 | Day 4 | Day 5 | Day 6 | Day 7 |
|-------|-------|-------|-------|-------|-------|-------|-------|
| Open app → **今日主線** visible | | | | | | | |
| Complete ≥1 lesson from main line | | | | | | | |
| Daily quest progress (note x/3) | | | | | | | |
| BKT 弱項 badge shown (if data) | | | | | | | |
| No crash / white screen | | | | | | | |
| Optional: parent report opened | | | | | | | |

## Program exit criteria

| Gate | Target |
|------|--------|
| Families completing 7-day sheet | ≥ **4 / 5** |
| P0 bugs (crash, data loss, paywall block) | **0** open |
| P1 bugs (wrong answer, broken visual) | ≤ **3** with workaround |
| False correctness / false completion | **0** |
| First-day overlay collision | **0** |
| Known mid-lesson energy cliff | **0** |
| [`TESTFLIGHT_QA.md`](TESTFLIGHT_QA.md) Phase S–X | All applicable rows checked |

## Sign-off

| Build | TestFlight build # | Dogfood lead | Date | Pass? |
|-------|-------------------|--------------|------|-------|
| | | | | |

## Phase AA — structured sign-off

When cohort tracking is complete, copy results to [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md) and confirm:

- [ ] ≥ **4 / 5** families completed 7 consecutive days
- [ ] **0** open P0 bugs (crash, data loss, paywall block)
- [ ] ≤ **3** open P1 bugs with documented workaround
- [ ] SE perf median PASS ([`PERF_SIGNOFF_SE.md`](PERF_SIGNOFF_SE.md))
- [ ] `bash scripts/testflight_gate.sh` PASS on release commit
