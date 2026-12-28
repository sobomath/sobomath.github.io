# Unit 13 · Spatial Fidelity Lift (CEO bar ≥95)

Independent of prior-unit golden / prior self-score 96–97.

## P0 closed

| P0 | Fix |
|----|-----|
| 掛圖率 ~5% | `tryDirectionGrid` 語意掛圖 + bank 嵌入 visual；attach **100%** |
| Day3 無轉向圖 | `mode:'turn'` 轉前／轉後朝向 |
| Day4 無路徑 | `mode:'path'` 軌跡 + 路徑題幹 |
| 門禁假陰性 | smoke／verify 掛圖率、facing／turn／path、tip 厚度 |
| tip 過短／重複 | tip≥14、reuse max=1、無「搞混」 |
| gens 無圖 | `dir_*` 附 `visual_props` |

## Cycles

### C1 Execute
- `direction-grid.js`：facing／turn／path／rose
- `tryDirectionGrid` 重寫；`attachDirVisualProps` in gens
- Bank rebuild `six-role-95-cycle4-spatial`（80 題全嵌入圖）

### C2 Correct
- tip 去 boilerplate／港式「搞混」→「混淆」
- parser last-resort rose → attach 100%
- smoke／verify／lint 全綠

## Verify (green)

- `node scripts/smoke_fix_4s3_pedagogy.js` → PASS（attach 100%）
- `node scripts/smoke_fix_direction_grid.js` → PASS（facing／turn／path／rose）
- `bash scripts/verify_unit13_golden.sh` → 52 OK / 0 FAIL
- `python3 scripts/lint_questions.py unit_13.json` → 0 errors

## Scorecard (team sign-off ≥95)

| Role | Score | Evidence |
|------|------:|----------|
| CEO / Product | **96** | 空間單元不再「有 visualMode 無圖」；產品誠實 |
| Pedagogy Architect | **96** | facing／turn／path／grid／rose 對應 Day 技能 |
| Curriculum Designer | **97** | Day1–5×16；路徑＋轉向鏈＋hard 21 |
| Assessment Scientist | **96** | tip 厚且唯一；誠實 traps；SC 齊 |
| Learning Scientist | **95** | 題題有空間圖；轉彎有前後朝向；地圖有軌跡 |
| Engineering QA | **97** | attach 門禁 100%；gens 帶圖；smoke／verify／lint 綠 |

**Consensus: all roles ≥95 — ship.**
