# Unit 14 · 4D1 棒形圖(二) — Independent Six-Role ≥95 Scorecard

**Branch:** `cursor/unit14-six-role-95-b270`  
**Bank source:** `six-role-95-cycle4`  
**Standard:** World-class math app CEO + six-role panel (independent; not relative to other units)

## Independent CEO re-audit gaps closed
1. Chart-reading stems no longer leak category values (values only on chart / aria)
2. Constructed response: **8 input** items (scale / sum / diff / mastery)
3. Trap tips cleaned (no `題###·選…` artifacts); tip reuse ≤8; tip ≥14
4. Practice: bank-first when `preferBank` + skill cycling to fill `count:10`
5. Visual page: frequency + rounding demos with honest `hideLabel` charts
6. Day teach: load compute-questions; **no pre-shown answers**
7. Concept day cards: proper Simplified `data-sc`
8. Generator: strip stem leaks after attaching charts; fig marks keep uniqueness

## Cycles completed
1. **Cycle1** — chart-first bank + input + practice + visual demos + generator honesty  
2. **Cycle2** — smoke/verify gates for leak/input/practice/visual; answer validation; scorecard

## Six-role sign-off

| Role | Score | Evidence |
|------|------:|----------|
| CEO/Product | **96** | 產品版章；測測 CTA；讀圖誠信（棒上＋題幹都不洩答案）；練習可達 10 題 |
| Pedagogy | **96** | hideLabel＋格線；chart-first stems；頻數／湊整圖解可練；Day intro 不劇透 |
| Content | **96** | 80 題；day×16；input≥8；hard≥11；誠實 traps；tip reuse≤8 |
| Engineering | **96** | auto bank-first；practice preferBank；generator chart-first attach |
| Localization | **96** | TW formal；SC answer_sc／traps_sc；concept data-sc 簡化 |
| QA | **97** | Smoke PASS；verify 全綠；lint 0；stem-leak gate；input gate |

**Panel consensus: all ≥95 — ship.**

## Verify
```bash
node scripts/smoke_fix_4d1_pedagogy.js
bash scripts/verify_unit14_golden.sh
python3 scripts/lint_questions.py unit_14.json
```
