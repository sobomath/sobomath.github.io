# Taiwan App Store — teaching locale policy

## Goal

Ship Traditional Chinese that reads naturally for **Taiwan** learners in teaching surfaces, while keeping **Hong Kong Education Bureau / 呈分試** product positioning.

## Do soften (teaching)

Surfaces: unit `concept` / `visual` / `day*` teach blocks, bank explanations, `compute-questions` tips, micro-lessons, quiz feedback.

Examples: 睇→看、唔好→不要、嘅→的、而家→現在、撳→按.

Tool: `python3 scripts/soften_teaching_cantonese.py`  
Gate: `python3 scripts/soften_teaching_cantonese.py --check` / `node scripts/smoke_tw_teaching_locale.js`

## Do **not** change (selling points)

Keep as product identity for the HK curriculum pitch (still valid when listing in Taiwan as “HK EDB-aligned”):

- 教育局 / EDB / 香港課程 / 小四至小六
- 呈分試 / SSPA window copy
- Paywall trust chips in `subscribe-cta.js`
- `engine/band-test.js`, `edb_alignment.html`, ASC paste sheets

## Notes

- Output stays **Traditional Chinese** (not Simplified).
- `*_sc` Simplified bank fields must stay Simplified: after softening TC banks, re-run OpenCC `t2s` on `question_sc` / `explanation_sc` / `options_sc` / `steps_sc` / `traps_sc` (and refresh `audit_tc_sc_strings.js`).
- Visual parsers (`visual_coverage.py`, `tryQuadId`) keep **dual** Cantonese|softened stems so coverage does not regress.
- Do **not** run the softener on `engine/visual-questions.js` regex bodies (file excluded from the script).
- Re-run the soften script after large bank regenerations.
