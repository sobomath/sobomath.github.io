# Phase 4 Roadmap — EDB must_include gap closure (batch 2)

Execution after Phase 1 merge on `main`. North star: **raise `audit_edb_must_include` covered count** from 28 toward P4–P6 foundation gaps, using the same staged CPA stepper pattern as Phase 1.

| Step | Unit | Code | Focus | Status |
|------|------|------|-------|--------|
| **4.1** | 7 | 4N7 | 小數位值 + 分類 + 比較（補齊 unit7 其餘 4 項 must_include） | ✅ |
| **4.2** | 8 | 4N8 | 小數加減 stepper | ⏳ |
| **4.3** | 3 | 4N3 | 倍數/因數/質數互動補齊 | ⏳ |
| **4.4** | 6 | 4N6 | 最簡分數 + 分數整數加減 | ⏳ |
| **4.5** | CI | — | Phase 4 smoke + audit coverage floor bump | ⏳ |

## Pattern (same as Phase 1)

1. Staged stepper on `unitN/visual.html` with picker + Next/Reset
2. Promote items in `COVERED_EVIDENCE` → `node scripts/audit_edb_must_include.js --bootstrap`
3. Smoke section in `smoke_wave4_content_integrity.js`
4. `check_static.sh` PASS

## CI

```bash
node scripts/audit_edb_must_include.js
node scripts/smoke_wave4_content_integrity.js
bash scripts/check_static.sh
```
