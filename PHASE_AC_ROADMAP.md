# Phase AC Roadmap — Content Moat (CEO Panel → 9.1)

Execution after Phase AA merge on `main`. Historical north star: **≥3000 bank Q**.
The former 93% raw visual-attach target was retired because it rewarded irrelevant
figures on intentionally abstract questions.

| ID | Agent | Deliverable | Status |
|----|-------|-------------|--------|
| **AC-1** | Content Moat | In-repo bank expansion → **3094 Q** | ✅ code |
| **AC-2** | Content Moat | Unit floor **≥55 Q** (target **74 Q**/unit) | ✅ code |
| **AC-3** | Visual Wave Captain | parser regression gate + CPA day policy | ✅ code |
| **AC-4** | Ship Captain | `smoke_phase_ac_content.js` + golden floor **≥3000** | ✅ CI |

Replaces deferred Mac-only `import_install_bundle.py` path for CI; Owner Mac import remains optional for EDB bundle refresh.

## AC-1 — Bank Expansion (no Mac)

```bash
python3 scripts/gen_ac_bank_expand.py
python3 scripts/gen_ac_bank_expand.py --check
```

| Metric | Before | After |
|--------|--------|-------|
| Total bank | 2231 | **3094** |
| Per-unit target | 36–89 (uneven) | **74** (7 units already ≥74 kept) |
| Generator | — | `scripts/gen_ac_bank_expand.py` (code-aware templates) |

## AC-2 — Unit Balance

All **41 units ≥ 55 Q**. Thin units (11–13, 20, 24–25) received the largest expansions (+19 to +38 each).

## AC-3 — Visual parser regression gate

| Metric | Phase AA | Phase AC |
|--------|----------|----------|
| CI floor | 90.0% | **93.0%** |
| Actual attach | 91.4% (2231 Q) | **93.9%** (3094 Q) |

Wave 13 parsers:

- `tryDecimalShareWord` — 絲帶平均、元/公斤分配
- `tryDecimalWordBank` — routes decimal money/mul to NL + fraction_bar banks
- NL codes **4N7/4N8/5N4/6N1** decimal routing
- Unit **6M5** expansions use circle templates (not rectangle on fraction_pizza)

## CI

```bash
python3 scripts/gen_ac_bank_expand.py --check
node scripts/smoke_phase_l_wave13.js
node scripts/smoke_phase_ac_content.js
bash scripts/check_visual_coverage.sh
bash scripts/check_static.sh
```

## Next: Phase AE

Parent dashboard depth + assessment trust loop per CEO panel.
