# Teacher sample sign-off pack

Structured pack for **human** HK primary math teacher review. Automated checks never mark units approved.

## Pack file

[`MathGames/WebContent/data/teacher-sample-pack.json`](../MathGames/WebContent/data/teacher-sample-pack.json)

| Field | Meaning |
|-------|---------|
| `status` | Keep `pending` until a teacher finishes every sampled unit |
| `units[].verdict` | `pending` → `approve` / `revise` / `block` |
| `units[].reviewerNotes` | Required human notes for every approved unit |
| `units[].evidenceUrl` | Required HTTPS link to the unit-level review evidence |
| `signOff.approvedAt` | Must stay `null` until a named teacher completes the sample |

## Units in this sample (10)

1, 2, 3, 4, 6, 9, 10, 15, 27, 29 — covers P4 number / measure and P5–P6 bridges.

## How to review

1. Install the current TestFlight build (see [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md)).
2. For each unit: open **concept → visual → day1** (then listed day2 when present).
3. Spot-check listed bank ids for answer correctness + distractor quality.
4. Write notes in `reviewerNotes`, link the source evidence, and set `verdict`.
5. Only after all sample verdicts are `approve`, set `status` to `approved` and fill
   every `signOff` field, including `approvedAt`. Never set `approvedAt` on a pending pack.

## Related gates

- `python3 scripts/check_teacher_review.py --automated-only` — mechanical bank integrity
- `python3 scripts/check_teacher_review.py` — recomputes the mechanical check, then
  validates this human sample (the committed template is expected to remain pending)
- `python3 scripts/check_release_evidence.py --mode structural` — contract check with
  warnings for evidence that has not been collected
- `node scripts/check_teachable_main_line.js` — concept/visual/day1 presence
- Full curriculum approval still uses `content-review-signoff.json` (separate, human-only)

The stored `automatedPrecheck` field in `content-review-signoff.json` is not release
evidence. Its status is deliberately `recompute_required`; the checker always reruns
the command against the current checkout.
