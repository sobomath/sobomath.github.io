# App Store submit evidence gate

This gate covers **version 2.3, build 64**. It is not part of normal
merge-request QA, archive upload, or TestFlight distribution.

## Owner waiver (current)

Product owner decided on **2026-08-08** that the following human-evidence
collections are **not required** for this submit:

| Evidence | File | Status |
|----------|------|--------|
| Teacher sample | `MathGames/WebContent/data/teacher-sample-pack.json` | `waived` |
| Dogfood cohort | `release-evidence/build-64/dogfood-cohort.json` | `waived` |
| Device performance | `release-evidence/build-64/device-perf.json` | `waived` |

Automated teacher precheck (`python3 scripts/check_teacher_review.py --automated-only`)
and the usual TestFlight / static / golden gates remain mandatory.

## Commands

```bash
# Passes while all three evidence docs are status=waived
bash scripts/app_store_submit_gate.sh

# Optional: still accept an archive source SHA when present
bash scripts/app_store_submit_gate.sh --expected-commit <full-40-character-sha>
```

Structural-only contract check:

```bash
python3 scripts/check_release_evidence.py --mode structural
```

## Re-enabling human evidence later

Change each document `status` from `waived` back to `pending` / `complete` /
`approved`, fill the human fields, set matching `release.sourceCommit`, then
run strict mode with `--expected-commit`.

## GitLab release invocation

`submit-gate` is a distinct manual job for:

- tags matching `appstore-v<version>-build<number>`; or
- a **Run pipeline** (`web`) pipeline with `RUN_APP_STORE_SUBMIT_GATE=1`.

With the owner waiver in place, the job should pass without
`RELEASE_SOURCE_COMMIT`. Set that variable only when re-enabling non-waived
complete evidence.
