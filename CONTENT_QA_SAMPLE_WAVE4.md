# Content QA 高風險抽樣報告 — Wave 4 Q0

抽樣單元：**U29（6N3）**、**U30（6N4）**、**U34（6M3）**  
規範：[`QUESTION_WRITING_SPEC_V1.md`](QUESTION_WRITING_SPEC_V1.md)  
日期：2026-07-11 · 範圍：概念頁邊界 + bank header／主題誠實（非全庫逐題）

## 摘要

| 單元 | 概念邊界 | Bank header | 抽樣結論 |
|------|----------|-------------|----------|
| U29 | ✅ 百格圖轉換、先不求折扣 | ✅ 6N3／百分數(一) | **Pass** — 保持轉換優先 |
| U30 | ✅ 增減／折扣；pictorial HTML 已修 | ✅ 6N4／百分數(二) | **Pass**（修後） |
| U34 | ✅ 圓周 only、明示非面積 | ✅ 6M3／周界(二) | **Pass** |

## U29 — 百分數(一) 轉換

- Concept：`百格圖` + `先不求折扣`（`smoke_p6_thin_concrete`）。
- 風險：word-bank 若混入折扣題會錯主題 → 審稿時 day4 應用題才允許折扣語境。
- 行動：維持；新題按規範 §5。

## U30 — 百分數(二) 應用

- Concept concrete：連續 +10%/−10% 基數變化 + 75 折例。
- **缺陷（已修於 Wave 4）：** pictorial 區塊曾因 `$100` regex 替換損壞（嵌套 `<p>`）。已改為「原價 100／110／99」無 `$` 捕獲衝突。
- 行動：合入後重跑 `smoke_wave3_pedagogy_depth` + 目視 concept。

## U34 — 圓周（非面積）

- Concept：`不求圓面積`／`不是面積` + 例 31.4；指向 U36 面積。
- 風險：bank／應用題寫「面積」→ blocker。
- 行動：維持邊界文案；golden／smoke 已有 scope gate。

## 後續（Pedagogy / QA）

1. 全庫 `lesson_specs`↔day 名稱 drift 清零（Pedagogy P0）。
2. 中段 U10–25 可操作 pictorial（Pedagogy P1）。
3. 每週抽 1 個 mid-unit bank 20 題按規範打勾。
