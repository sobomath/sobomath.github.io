# Phase AL Roadmap — Platform Consistency + CI Hardening (CEO Panel)

Execution after Phase AK merge. North star: **one SSOT for 30 interactive visual units + hardened CI gates**.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AL-1** | Platform Architect | `data/interactive-visual-units.json` + `build_interactive_visual_units.js` | ✅ code |
| **AL-2** | Platform Architect | Refactor `daily-path.js`, `assessment-trust.js`, `unit-day.js` → `InteractiveVisualUnits` | ✅ code |
| **AL-3** | Trust Captain | `engine/trust-keys.js` — shared experiment / visual quest / view keys | ✅ code |
| **AL-4** | Platform | `generate_units.py` reads `build-manifest.json` version (no hardcoded `V=151`) | ✅ code |
| **AL-5** | Ship Captain | `check_interactive_visual_sync.js` + `smoke_phase_al_platform_consistency.js` + CI | ✅ CI |

## AL-1 — Interactive Visual SSOT

Canonical file: `MathGames/WebContent/data/interactive-visual-units.json` (30 units with `mode` + `code`).

Build:

```bash
node scripts/build_interactive_visual_units.js
```

Outputs:

| Artifact | Purpose |
|----------|---------|
| `data/interactive-visual-units.js` | Loaded on `index.html` + `parent_report.html` |
| `unit-day.js` injected block | Day pages without extra script tag |

## AL-2 — Runtime Refactor

Removed inline `INTERACTIVE_VISUAL_UNITS = {…}` from:

- `daily-path.js`
- `engine/assessment-trust.js`
- `unit-day.js` (duplicate block)

All use `window.InteractiveVisualUnits.isUnit(id)`.

## AL-3 — Trust Keys

`engine/trust-keys.js`:

| Key | Constant |
|-----|----------|
| Visual-first A/B | `hkc_exp_visual_first_v1` |
| Quest task 19 | `hkc_dq_visual19_<date>` |
| Lifetime view | `hkc_visual_u<unitId>` |

Wired in `daily-path.js`, `daily-quest.js`, `unit-common.js`, `assessment-trust.js`.

## AL-4 — Generator / Manifest Alignment

`scripts/generate_units.py` now sets `V = _read_manifest_version()` from `build-manifest.json`.

Regen workflow:

```bash
node scripts/build_manifest.js
node scripts/sync_cache_version.js
```

## AL-5 — CI Gates

```bash
node scripts/check_interactive_visual_sync.js --check
node scripts/build_interactive_visual_units.js --check
node scripts/smoke_phase_al_platform_consistency.js
bash scripts/check_static.sh
```

`smoke_phase_ai_interactive.js` now reads unit list from JSON (no duplicate `AI_UNITS` array).

## Next: Phase AM

Content depth + retention experiments per CEO panel.
