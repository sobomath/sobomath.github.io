# CHARACTER_BIBLE — 數寶（Sobo）角色與寵物系統

> **SSOT** for mascot copy, growth rules, and pet–learning bindings.  
> Code truth: `MathGames/WebContent/engine/sobo-engine.js`  
> Reconcile plan: `docs/SOBO_EARLY_LEVEL_PLAN.md`

---

## 10. 寵物系統設計（階段 5）

### 10.1 鐵律

寵物成長 = **真實學習成果**。進化與經驗值**不可**課金或亂答購得，只能由「正確、用心、持續」的學習賺取。

**現況（Build 15+）**

| 鐵律 | 實作 |
|------|------|
| 答對才得 EXP | `SoboEngine.awardForCorrect()` — quiz / review |
| 答錯不扣 | ✅ |
| 不可課金跳級 | 商店只賣背景裝飾；PRO 賣能量/模擬測 |
| 每日上限 | `DAILY_CAP = 120` |

**已知灰色地帶（待 P1+ reconcile）**：每日任務 `pet` 獎勵、3/3 彩蛋 +8 EXP 唔經答題 — 屬留存獎勵，唔賣跳級。

---

### 10.2 成長綁定機制

| 寵物機制 | 綁定學習行為 | 目標 | 現況 |
|----------|--------------|------|------|
| 經驗值/升級 | 答對題（難題 EXP 多） | 鼓勵挑戰難度 | ✅ `EXP 3/4/5` + 新手 1.5× |
| 進化階段 | 原：單元掌握 + 累計學習日數 | 綁真實能力 | ✅ **P1 dual-gate**（LV + mastered/streak/mock） |
| 寵物肚餓 | SM-2 / Leitner 到期未複習 | 友善包裝複習 | ✅ mood + **P1 複習餵食 +2 EXP** |
| 寵物唔舒服 | 弱項 lapses 高 | 包裝錯因診斷 | ⚠️ accuracy 代理；P1 複習完成→恢復活力 toast |
| 心情/活力 | 連續學習日數 (streak) | 推動每日返嚟 | ⚠️ streak ≥ 3 → 活力文案 |
| 特殊形態 | 攻克弱項 | 獎勵高價值行為 | ❌ 只有貼紙，無新外觀 — P2 |

**每日任務接線（P0 ✅）**

| Task | 觸發 |
|------|------|
| 6 餵數寶 1 次 | 首次答對獲 Sobo EXP → `DailyQuest.recordSoboFeed()` |
| 7 探訪數寶之家 | 開啟 `sobo.html` → `DailyQuest.recordPetRoomVisit()`（每日 pick 低權重） |

---

### 10.3 SM-2 → 寵物敘事包裝

引擎：`mastery-engine.js`（BKT + Leitner 間隔，非獨立 `sr-engine`）。

| 敘事 | 設計 | 現況 |
|------|------|------|
| 到期複習 → 肚餓 | 答對到期題 = 餵食 | 肚餓文案 ✅；複習答對 **+2 EXP + 餵飽 toast** ✅ |
| lapses 弱項 → 唔舒服 | 攻克 = 醫返佢 | 弱項文案 ✅；複習 session 減少 due → **恢復活力 toast** ✅ |
| 單元 mastered → 進化 | 獲得新形態 | 貼紙 ✅；stage 2 為純 LV 3 首課快感（詳見 `SOBO_EARLY_LEVEL_PLAN.md`），stage 3 需 mastered≥8 + streak≥7 + mock≥1 ✅ |

---

### 10.4 進化三層

| 階段 | 名稱 | 原進化條件 | **P1 dual-gate** |
|------|------|-----------|------------------|
| 1 | 數蛋寶 | 起步快成功感 | LV 1 |
| 2 | **青羽形態**（主視覺；勿與角色名「數寶」撞名） | 首課 D1 即可達成 | **LV 3**（純 LV 門檻，確保首課 5–8 題見首次進化） |
| 3 | 光輝數靈 | 弱項 + 模擬試 + 長 streak | **LV 15 + mastered ≥ 8 + streak ≥ 7 + mock ≥ 1** |

> **中段成長里程碑（LV 3 → LV 15 留存補完，純裝飾、絕不賣跳級）**：
> - **LV 5**：免費解鎖「數芽髮夾」裝扮（若已擁有則保留並提示達成里程碑）。
> - **LV 8**：免費解鎖「森林」房間背景（若已擁有則免費贈送「小書架」傢俬）。
> - **LV 12**：數寶之家 HUD 啟動「光輝數靈衝刺中」進度高亮提示。

> P0 naming：角色永遠叫「數寶」；stage2 顯示名用 `青羽形態` / SC `青羽形态`（`STAGES[1].key` 仍為 `adult`）。

**UI 提示**：`SoboEngine.evolveHintText()` — sobo.html + daily-path EXP 條 ✅

---

### 10.5 防刷護欄

- 難題 EXP > 易題 ✅  
- 答對才得 EXP ✅（任務 bonus 除外）  
- 每日 EXP 上限 ✅  
- 純靠學習 ⚠️  

---

### 10.6 商業綁定

- **留存**：streak + 肚餓 mood + 每日任務 → D7/D30  
- **能量**：限做題次數，唔限數寶 EXP  
- **PRO**：無限能量、模擬測、家長報告 — 唔賣寵物成長  

---

## 角色設定

| 屬性 | 數蛋寶 | 青羽形態 | 光輝數靈 |
|------|--------|----------|----------|
| Key | `baby` | `adult` | `final` |
| nameSc | 数蛋宝 | 青羽形态 | 光辉数灵 |
| 觸發 | LV 1 | LV 3 | LV 15 + **mastered ≥ 8, streak ≥ 7, mock ≥ 1** |
| 圖 | `sobo-baby.png`（`450×450 @3x` 零白邊） | `sobo-adult.png`（`450×450 @3x` 零白邊） | `sobo-final.png`（`450×450 @3x` 零白邊） |

**Mood 優先序**（`stateLabel()`）：肚餓（due 題）→ 唔舒服（弱項）→ 活力（streak≥3）→ 開心

**圖鑑貼紙**（12）：hatch / lv5·10·15 / evolve2·3 / streak3·7 / master1·5·10 / daily  
美術：`images/pets/stickers/sticker-{id}.jpg`（數寶生活插畫卡；emoji 僅作 fallback）

---

## 文案禁區（P0 已清）

勿再使用舊 19 寵物 copy：

- ❌ 「蛋蛋 200 分→幼年、500 分→成年」  
- ❌ 「清潔值 / 快樂值 / 飽足度」作為數學版主敘事  

改用：

- ✅ 「答對題目賺 EXP · 純學習成長 · 不可課金跳級」  
- ✅ 「數寶肚餓 → 去複習到期題」  

---

## 相關檔案

| 檔案 | 職責 |
|------|------|
| `engine/sobo-engine.js` | EXP / LV / 進化 / mood / 貼紙 |
| `engine/quiz-engine.js` | 答對餵食 + EXP 飛字 + 進化儀式 |
| `daily-quest.js` | 任務 6/7 接線、3/3 驚喜餵食 |
| `sobo.html` | 數寶之家 UI |
| `reward-helper.js` | 金幣 + petScore → Sobo EXP |
| `engine/mastery-engine.js` | BKT / Leitner → mood / 複習 |
