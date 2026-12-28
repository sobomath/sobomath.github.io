# 單元地圖 P3｜關卡級主路徑 — 詳細計劃與分享稿

**狀態：** 開工中（Cycle A–C）  
**分支／PR：** `cursor/home-map-p0-p1-b270` · https://github.com/sisiyeung1126-max/math-games-ios/pull/434  
**前置：** P0–P2 已合併進同一 PR（SSOT、首屏 CTA、day pips、地標、常駐 Sobo）  
**目標分數：** 工程複評 **8.6 → ≥9.3**（路徑清晰度為主槓桿）

---

## 一、給決策者的 30 秒版

| 問 | 答 |
|----|-----|
| 現在地圖差在哪？ | 主泡泡仍是「單元」；孩子要先懂 hub，才能打關 |
| P3 做什麼？ | **當前進度單元就地展開成關卡泡泡**（Expand-in-place） |
| 付費解鎖？ | **PRO／已訂閱＝全部單元 + 全部課日不鎖**，可按需要跳關 |
| 不做什麼？ | 不炸開 200+ 關、不重畫皮膚、不改免費 soft-lock |
| 成功長怎樣？ | 點地圖＝點下一關；數寶站在「第 N 單元第 K 關」 |
| 風險？ | 中等；有 feature flag 可一鍵退回 P2 |

---

## 二、背景與評測錨點

### 已完成（P0–P2）→ 現況 **8.6/10**

| 波次 | 成果 |
|------|------|
| P0 | `curriculum` → `HOME_UNITS` SSOT；onboard 藏全圖；skeleton 首繪 |
| P1 | 可點 day pips；增量 `tryPatchHomeMap`；free 徽章 |
| P2 | 9 中途地標；Sobo 常駐；`mapT`；connector 節流；unit-map 死鏈清理 |

### 缺口（為何還要 P3）

| 現況 | 世界級（Duolingo 級） |
|------|----------------------|
| 主節點＝單元城 | 下一顆＝下一課 |
| day pips 是附屬小點 | 關卡就是路上的大泡泡 |
| Sobo 站在單元圓上 | Sobo 站在「第 K 關」上 |
| DailyPath mini-map 已是關卡語意 | 全圖應同一語意 |

**結論：** 信任／首屏已夠；差的是**路徑語義**，不是再堆裝飾。

---

## 三、產品原則（寫死）

1. **單一 next-up** — 地圖與 DailyPath 共用 `DailyPath.getNextUp()`，禁止第二套演算法。  
2. **展開式，非全量關卡牆** — 預設仍顯示單元；只展開 next-up／進行中（同時 ≤2）。  
3. **Onboard 不變** — `hp-onboard` 繼續 `display:none` 全圖。  
4. **解鎖（2026-07 更新）**  
   - **免費：** 單元 soft-lock + 關內「前關 cleared → 後關可打」  
   - **付費（PRO／`_isSubscribed`）：** 全部單元 + 全部課日解鎖（地圖 pips、lesson trail、單元 hub 一致）  
5. **可回退** — `localStorage.hkc_map_lesson_path`：`'0'` 關、缺省／`'1'` 開。

---

## 四、選定方案：Expand-in-place

```
[🏕️ 地標] → [單元11 ●] → [單元12 ●]
                         → [單元13 頭]
                              ○1   ●2   ★3(Sobo·你在這)   🔒4   🔒5
                         → [單元14 ♛ boss]
```

（付費用戶：🔒 改為可點的 playable。）

### 與備選比較

| 方案 | 優點 | 為何不選／選 |
|------|------|----------------|
| A. 全圖 200+ 關泡泡 | 最像 Duolingo | 過密、捲動地獄、WKWebView 重 → **否** |
| B. 點單元進二級頁 | 實作簡單 | 多一跳，違背「地圖上走」→ **否** |
| **C. 就地展開（本方案）** | 密度可控、與 mini-map 同語意 | **採用** |

### 誰展開？

| 單元狀態 | UI |
|----------|-----|
| 已完成 | 單顆＋星星（可重玩） |
| 未開始且非 next-up | 單顆「可開始」 |
| **next-up 或 in-progress** | 單元頭 ＋ **橫向關卡列**（主互動） |

---

## 五、資訊架構

### 節點類型

| 類型 | class | 點擊行為 |
|------|-------|----------|
| 單元頭 | `.unit-node` | 完成→重玩 modal；否則維持／進 hub（次要） |
| 關卡泡泡 | `.lesson-node` | 可打→`unitN/dayK.html?of=L`；鎖→toast |
| 地標 | 既有 chip | 仍裝飾（本輪不互動） |
| Boss | 單元頭♛ | 展開時末關可標 ♛ |

### 關卡狀態

```
locked  → 免費：單元未解鎖 或 前一關未 cleared；付費：不出現
current → DailyPath.dayNum / getNextUnclearedDay
done    → mapIsDayCleared
next-up → 與 DailyPath 對齊的那一顆（掛 Sobo）
```

### Next-up 對照表

| 來源 | 地圖高亮 |
|------|----------|
| `getNextUp().unitId + dayNum` | `.lesson-node` + `data-testid="map-lesson-next-up"` |
| linear fallback | `getNextUnclearedDay(unitId)` |
| BKT same-unit | 同單元內 day；badge「弱項複習」 |

---

## 六、工程設計

### 6.1 檔案職責

| 檔案 | 變更 |
|------|------|
| `MathGames/WebContent/home-map.js` | `renderLessonTrail`、展開、Sobo 改掛關卡、patch、flag、`isDayPlayable` PRO 全開 |
| `MathGames/WebContent/ui-baseline.css` | `.lesson-trail`／`.lesson-node`／橫向 scroll／Reduce Motion |
| `MathGames/WebContent/daily-path.js` | 「查看完整地圖」scroll 對準 `map-lesson-next-up` |
| `MathGames/WebContent/unit-common.js` | hub `bootIndex` PRO 全日解鎖 |
| `scripts/smoke_home_map_p3.js` | 新門禁 |
| `docs/home-map-p3-plan.md` | 本文件 |

### 6.2 API

```js
function mapLessonPathEnabled() { /* flag, default true */ }
function collectExpandUnitIds(nextUpId) // ≤2
function renderLessonTrail(unitId, levels, nextDay, opts) // → .lesson-trail
function isDayPlayable(unitId, dayNum) // PRO → true
function tryPatchHomeMap(wrap, isLangSC) // trail-aware
```

### 6.3 Feature flag

```js
// localStorage.hkc_map_lesson_path
// '0' = 關（P2 行為）
// 缺省或 '1' = 開（P3）
```

---

## 七、UX 細則

1. **手機優先：** 關卡列在單元頭下方，`overflow-x: auto`；進入地圖時對準當前關。  
2. **尺寸：** 當前關略大於其他；鎖關降透明。  
3. **a11y：** `第 13 單元，第 3 關，進行中`；鎖關 toast。  
4. **與今日卡：** 「查看完整地圖」捲到關卡 next-up。  
5. **付費彈性：** 訂閱後可直接點任意單元／任意課日。

---

## 八、執行循環

### Cycle A — 骨架（P3a）+ 付費解鎖

- [x] `renderLessonTrail` + CSS  
- [x] next-up／in-progress 自動展開（≤2）  
- [x] Sobo 掛在當前關  
- [x] flag 預設開  
- [x] PRO：單元 + 課日全開（map + hub）  

### Cycle B — 對齊與 patch（P3b）

- [x] `tryPatchHomeMap` 更新 lesson next-up／進度  
- [x] DailyPath 捲動對準 lesson  

### Cycle C — 打磨與複評（P3c）

- [x] Reduce Motion、smoke  
- [ ] 工程複評 scorecard（合併後）  
- [ ] 更新 PR 描述  

---

## 九、驗收門禁（`scripts/smoke_home_map_p3.js`）

| ID | 斷言 |
|----|------|
| P3-1 | flag 預設展開；`=0` 時邏輯可關 |
| P3-2 | `renderLessonTrail`／expand helpers |
| P3-3 | `data-testid="map-lesson-next-up"` |
| P3-4 | Sobo CSS／掛關卡 |
| P3-5 | 鎖關 toast 路徑 |
| P3-6 | 可打關走 `dayHref` |
| P3-7 | patch trail-aware |
| P3-8 | onboard 仍隱藏 `#pathWrap` |
| P3-9 | p0p1／p2／adventure／quality／p3 全綠 |
| PRO | `isDayPlayable` + hub `isProDayUnlock` |

---

## 十、明確不做（本輪）

- 全圖永久展開 200+ 關  
- 地標可點 lore／獎勵（列 P4）  
- 改免費 soft-lock／energy 經濟  
- 重畫世界 SVG 皮膚  

---

## 十一、成功敘事

> 孩子打開 App → 首屏一顆「開始學習」→ 上課。  
> 點「查看完整地圖」→ 畫面停在**第 N 單元第 K 關**，數寶站在那一顆。  
> **付費家庭**可按需要跳任意關；免費仍循序解鎖。

---

## 十二、分享用摘要

```
【地圖 P3】關卡級主路徑 + 付費全關解鎖
• Expand-in-place（≤2）；Sobo 在關卡泡泡
• PRO：全部單元＋全部課日可打
• flag：hkc_map_lesson_path=0 可退 P2
• PR：https://github.com/sisiyeung1126-max/math-games-ios/pull/434
```
