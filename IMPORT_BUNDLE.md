# Import Bundle — 3300 Q Production Bank

Phase **Y-1**: merge Owner Flask `install_bundle` into app unit JSON banks.

## Prerequisites (Owner Mac)

1. Download / build `install_bundle` to `~/Downloads/install_bundle/`
2. Layout:

```
install_bundle/
  questionbank/4N1.json
  questionbank/4N2.json
  ...
  static/fraction_pizza_teaching.js
  curriculum/ks2_math_curriculum_v2.json
```

## Commands

```bash
# Inventory only (safe on any machine)
python3 scripts/import_install_bundle.py --scan

# Preview mappings without writing
python3 scripts/import_install_bundle.py --validate
python3 scripts/import_install_bundle.py --dry-run

# Full import (Owner Mac, bundle present)
python3 scripts/import_install_bundle.py
```

After import:

```bash
node scripts/sync_cache_version.js
node scripts/build_manifest.js
python3 scripts/visual_coverage.py
bash scripts/check_static.sh
```

## Mapping

- App units: `MathGames/WebContent/data/questions/unit_XX.json`
- Curriculum codes mapped via `data/curriculum.json` + `BANK_MAP` in import script
- Target scale: **~3300** bank questions across 41 units

## Phase AC — In-repo expansion (no Mac)

CI and cloud agents can reach **≥3000 Q** without the bundle:

```bash
python3 scripts/gen_ac_bank_expand.py
python3 scripts/gen_ac_bank_expand.py --check
```

Current repo: **3094** generated + curated questions (`scripts/gen_ac_bank_expand.py`). Owner Mac import remains optional for refreshing from Flask EDB bundle (~3300).
