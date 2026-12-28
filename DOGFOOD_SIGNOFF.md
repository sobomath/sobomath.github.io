# Dogfood Sign-off Tracker

Use after [`TESTFLIGHT_DOGFOOD.md`](TESTFLIGHT_DOGFOOD.md) cohort completes tracking. Automated readiness: `node scripts/check_dogfood_readiness.js`.

> This Markdown sheet is a human runbook, not machine-verifiable release
> evidence. For build 64, transcribe the underlying daily records and evidence
> links into [`release-evidence/build-64/dogfood-cohort.json`](../release-evidence/build-64/dogfood-cohort.json).
> The strict App Store gate recomputes 7-day completion and bug counts from that
> JSON; a checked box or typed “PASS” here is not accepted as proof.

## Build under test

| Field | Value |
|-------|-------|
| TestFlight build # | **48** |
| App version | 1.3 |
| Git branch / commit | `cursor/fix-home-paywall-nav-b270` |
| Gate run date | `node scripts/check_dogfood_readiness.js` → |
| Static gate | `bash scripts/check_static.sh` → |
| Teacher sample pack | [`TEACHER_SAMPLE_SIGNOFF.md`](TEACHER_SAMPLE_SIGNOFF.md) — ready for review (not approved) |

## Cohort summary

| Metric | Result | Target | Pass? |
|--------|--------|--------|-------|
| Families completing 7 days | / 5 | ≥ 4 | |
| D7 retention (cohort) | % | ≥ 20% | |
| Parent dash opened (≥1×) | / 5 families | ≥ 3 | |
| P0 bugs open | | 0 | |
| P1 bugs open | | ≤ 3 | |
| Crash-free sessions | | ≥ 99.5% | |
| Storage loss reports (streak/energy wipe) | | 0 | |
| First math action p50 | sec | < 60 sec | |
| First warm-up completion | % | establish baseline; report honestly | |
| Children explaining “same-question retry is free” | / tested | ≥ 80% | |
| False correctness / false completion | | 0 | |
| First-day overlay collision | | 0 | |
| Mid-lesson energy interruption | | 0 | |

## Per-family quick log

| Family | P4/P5/P6 | D7 done? | Parent dash? | PRO trial? | Blockers |
|--------|----------|----------|--------------|------------|----------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

## Role sign-off

| Role | Name | Date | Notes |
|------|------|------|-------|
| PM / Dogfood lead | | | |
| QA | | | |
| Release captain | | | |
| Teacher (sample pack) | | | See `teacher-sample-pack.json` — human only |

## ASC readiness (same build)

- [ ] [`ASC_LAUNCH_KIT.md`](ASC_LAUNCH_KIT.md) checklist complete
- [ ] [`LAUNCH_EXECUTION.md`](LAUNCH_EXECUTION.md) P0 rows done
- [ ] [`BUILD_RHYTHM.md`](BUILD_RHYTHM.md) ship checklist green
- [ ] `com.kwokwaiyeung.mathgames.yearly` **7-day free trial** live
- [ ] Free tier copy matches app + ASC
- [ ] Screenshots uploaded (6.7" + 5.4" SE)
- [ ] Privacy nutrition labels filed
- [ ] Anonymous sync remains **opt-in** (default off)

When all rows PASS → proceed to App Store submit.
