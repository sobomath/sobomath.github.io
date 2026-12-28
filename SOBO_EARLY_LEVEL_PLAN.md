# 數寶初期升級方案 — 全 Agent 聯合提案（Duolingo 對標）

> **目標**：首課 5–8 題內必見升級；首兩課見第一次進化（數蛋寶→數寶）；中期起恢復現有曲線，維持「成長=真實學習」底線。  
> **Duolingo 對標**：微勝利密度、可見進度條、連勝/每日目標、慶祝儀式、能量門檻但不阻成長敘事。

---

## 現況診斷（Economy Agent）

| 項目 | 舊值 | 問題 |
|------|------|------|
| LV1→2 所需 EXP | 50 | 約 17 題（易題）才升級，首課無「哇」時刻 |
| 首次進化 | LV 5 | 累計 ~350 EXP，約 90+ 題，D1 流失風險高 |
| 每題 EXP | 2 / 3 / 4 | 偏保守，進度條填充慢 |
| 每日上限 | 120 EXP | 合理，保留 |

**P0 已落地（本 PR）**：見 `sobo-engine.js` — 初期降本 + 新手 EXP 加成 + 首次進化提前至 LV3。

---

## Agent 方案總表

| Agent | 代號 | P0（本輪） | P1（下個 sprint） | P2（長線） |
|-------|------|-----------|------------------|-----------|
| **Retention / Streak** | HR | 升級 toast 接 Streak 慶祝鏈 | 首 3 日「新手每日目標」降為 15 EXP | 週聯賽榜（Bronze→Gold） |
| **Loop Architect** | AJ | 每日任務「餵數寶」pet 獎勵 +50%（僅 LV≤5） | 完成 3/3 任務 → 數寶彩蛋動畫 | Visual 30s 任務完成 + 進度條 pulse |
| **Pedagogy Captain** | AI/AG | 答對瞬間 mini EXP 飛入數寶頭像 | 互動 visual 完成 → +8 EXP（一次/日） | Combo 3 連對 → +2 bonus EXP |
| **Economy** | HR-5 | 初期曲線 + 新手 1.5×（首 30 題） | 能量耗盡仍可養數寶（EXP 不受能量阻） | PRO 不賣 EXP，只賣能量/模擬測 |
| **Parent Moat** | AE/AK | 家長報告加「本週數寶 +N 級」 | 分享卡：「仔女今日幫數寶升級」 | 弱項練習完成 → 數寶「恢復活力」敘事 |
| **Visual Wave** | HV | 進化儀式沿用 `soboEvolveCeremony` | 首進化專屬粒子 FX（`evolve-fx.js`） | 數寶之家背景解鎖與 LV 掛鉤 |
| **Trust Captain** | AK | 文案：「純學習成長，不可課金跳級」不變 | A/B：`hkc_exp_sobo_early_v1` 曲線微調 | 監測 D1 完成首課率 |
| **Ship Captain** | AF | `smoke_sobo_early_level.js` + Build bump | TestFlight 首課錄屏 QA | KPI 寫入 `PERF_BASELINE.md` |
| **CEO / Launch** | — | D1 目標：≥70% 首課見 LV+1 | D7：≥40% 見首次進化 | 對標 Duolingo onboarding funnel |

---

## 1. Retention / Streak Agent（HR）

**Duolingo 參考**：Daily goal 環、streak freeze、課後三格結算（XP / 連勝 / 準確率）。

**方案**
- **P0**：`quiz-engine.js` 已有 `soboToast` + `soboEvolveCeremony`；初期曲線令首課必觸發 ≥1 次 toast。
- **P1**：`StreakEngine` 新增 `newbieDailyGoal = 15`（首 3 個日曆日），達標彈窗文案「數寶今日吃飽啦！」。
- **P1**：連勝 ≥2 天且 LV≤5 → 每日任務自動插入 task 11「餵數寶並答對 3 題」。
- **P2**：週聯賽（本地榜 + 匿名暱稱），每週一重置；不課金、不 PvP 聊天。

**KPI**：D1 streak 保存率、首課 `level_up` 事件率 ≥70%。

---

## 2. Loop Architect Agent（AJ）

**Duolingo 參考**：Home path 單一 CTA、quest 嵌在 daily path、完成 3/3 有驚喜。

**方案**
- **P0**：`daily-quest.js` task 6/11 的 `pet` 獎勵在 LV≤5 時 ×1.5（與 engine 曲線一致）。
- **P1**：3/3 任務全清 → `SoboEngine.addExp(8)` 一次性「驚喜餵食」。✅
- **P1**：`daily-path.js` 數寶頭像旁顯示 `EXP xx/yy` mini 條（只讀 snapshot）。
- **P2**：A/B `visual-first` variant B 完成 visual → 額外 +3 EXP。

---

## 3. Pedagogy Captain Agent（AI / AG / AD）

**Duolingo 參考**：每步即時回饋、錯題重教、lesson 內 combo 鼓勵。

**方案**
- **P0**：每題答對 → 題目區右上角 `+EXP` 飛字（0.8s，不阻操作）。✅
- **P1**：`unit-common.js` visual 30s 完成 → `SoboEngine.addExp(8)`（每日一次）。
- **P1**：`quiz-engine` combo ≥3 → 本題 EXP +2（仍計入 daily cap）。
- **P2**：錯題後答對 → 「數寶為你驕傲」語音 + 1 bonus EXP（每日上限 3 次）。

**原則**：EXP 仍只來自學習行為，難題加成保留。

---

## 4. Economy Agent（HR-5 / Energy）

**Duolingo 參考**：Hearts 限 free 做題次數，但 streak/寵物敘事不綁付費跳級。

**方案**
- **P0（已實作）**：

  ```
  LV1→2: 10 EXP   （舊 50）
  LV2→3: 15 EXP   （舊 75）
  LV3→4: 20 EXP   + 首次進化（舊 LV5）
  LV4→5: 28 EXP
  LV5→6: 38 EXP
  LV6–10: 50→110 漸進
  LV11+: 50+25·(L-1) 原曲線

  首 30 題正確：EXP ×1.5
  難度 EXP：3 / 4 / 5（舊 2/3/4）
  ```

- **P1**：確認 `EnergyEngine` 耗盡時 `SoboEngine.awardForCorrect` 仍正常（已如此，加 smoke）。
- **P2**：金幣商店純裝飾，永不賣 EXP / 跳級。

**首課試算（P0）**：5 題全對（難度 2）≈ 5×6=30 EXP → LV1→2→3 + **首次進化** ✓

---

## 5. Parent Moat Agent（AE / AK）

**Duolingo 參考**：Family Plan、進度郵件；我們用 BKT 弱項報告。

**方案**
- **P0**：`parent_report.html` 加一行「數寶本週 LV x → y」（讀 `SoboEngine.get()`）。
- **P1**：分享摘要「今日升級 N 次 · 進化 1 次」。
- **P2**：弱項單元完成 → 數寶 mood 由 `unwell` → `happy`（已有 `stateLabel` 邏輯）。

**信任底線**：家長看得到成長，但文案強調「來自答對題目」。

---

## 6. Visual Wave Agent（HV）

**Duolingo 參考**：Character 進化、全屏 celebration、音效。

**方案**
- **P0**：沿用 `soboEvolveCeremony`；進化提前至 LV3 提高 D1 儀式感。
- **P1**：首進化（stage 2）專用 `evolve-fx.js` 粒子 + TTS「數蛋寶長大啦！」。
- **P2**：LV 10 / 15 解鎖數寶之家背景（非金幣），長線收集。

---

## 7. Trust Captain Agent（AK）

**方案**
- **P0**：`ASC_COPY.md` / paywall 維持「不可課金跳級」；僅調整學習曲線。
- **P1**：Feature flag `hkc_exp_sobo_early_v1`：A=舊曲線 / B=新曲線，追 `EventTracker level_up`。
- **P2**：若 B 組 D7 留存 ↑ 且 mock 分數不 ↓ → 全量。

---

## 8. Ship Captain Agent（AF）

**方案**
- **P0**：`node scripts/smoke_sobo_early_level.js` — 斷言 5 題可升 ≥2 級 + stage≥2。
- **P0**：Build 13 + TestFlight 首課 dogfood checklist（見下）。
- **P1**：`testflight_gate.sh` 納入 smoke。

### TestFlight 首課 QA（新增）

- [ ] 新帳／清資料 → Unit 3 首課 5 題全對 → 見「數寶升到 LV 2」toast
- [ ] 同課繼續至 ~8 題 → 見進化儀式「數蛋寶→數寶」
- [ ] 數寶之家 EXP 條與 toast 一致
- [ ] 家長報告顯示數寶等級（P1）

---

## 9. CEO / Launch Agent

**North star**：Duolingo 首 session 3–5 分鐘內必有一次「成就解鎖」。

| 指標 | 基線（估） | P0 目標 |
|------|-----------|---------|
| 首課 `level_up` 事件率 | ~25% | **≥70%** |
| D1 首次進化率 | ~8% | **≥35%** |
| D7 留存 | TBD | +5pp vs 基線 |
| 模擬測均分 | 不變 | 不下降（曲線只影響寵物） |

**決策**：P0 先 ship 曲線；P1 做飛字 + 家長報告；P2 聯賽與 A/B 全量。

---

## 實作檔案（P0）

| 檔案 | 變更 |
|------|------|
| `engine/sobo-engine.js` | 初期曲線、新手加成、LV3 進化 |
| `scripts/smoke_sobo_early_level.js` | CI 斷言 |
| `MathGames/Info.plist` | Build 13 |

---

## Duolingo ↔ 數寶對照圖

```mermaid
flowchart LR
  subgraph DL[Duolingo]
    A1[Lesson] --> A2[+XP bar]
    A2 --> A3[Level up]
    A3 --> A4[Streak / Goal]
  end
  subgraph SB[數寶]
    B1[答對題] --> B2[Sobo EXP]
    B2 --> B3[LV / 進化 toast]
    B3 --> B4[每日任務 / 連勝]
  end
  A1 -.->|對標| B1
  A2 -.->|對標| B2
  A3 -.->|對標| B3
  A4 -.->|對標| B4
```
