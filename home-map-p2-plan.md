# Home Map P2 + Engineer Re-Audit

## P2 shipped
1. Mid-path landmarks ×9 (P4/P5/P6 themed chips)
2. Persistent Sobo on next-up; 3s floater retired
3. `mapT(tc, sc)` for journey chrome; stale「5 章節」removed
4. Connector `scheduleDrawPathConnectors` + resize debounce 120ms
5. `unit-map.html` debt: hubs clean; `unit-common` keeps legacy rewrite + comment
6. Smokes: `smoke_home_map_p2.js` + P0/P1/adventure/quality green

## Verify
- `node scripts/smoke_home_map_p2.js` PASS
- `node scripts/smoke_home_map_p0_p1.js` PASS
- `node scripts/smoke_home_map_adventure.js` PASS
- `node scripts/smoke_home_map_quality.js` PASS

---

# Detailed engineer re-audit（P0–P2 後）

**評測基準：** 全球最佳兒童教育 App 路徑圖（Duolingo path / Khan Kids / Moose Math 級）  
**對象：** 首頁冒險地圖（`home-map.js` + DailyPath + SSOT）  
**明確排除：** 不跟單元 pedagogy golden 分數混打

## 總分

| | |
|--|--|
| **工程總分** | **8.6 / 10** |
| **相對改造前** | ~6.8 → **8.6**（SSOT／首屏／日課粒度／穩定繪製） |
| **相對世界第一** | 仍差：單元級主泡泡未完全變成「關卡級主路徑」；世界探索深度有限 |

## 分項評分

| 維度 | 分 | 證據 |
|------|---:|------|
| 資料誠實 / SSOT | **9.2** | `curriculum.json` → `home-units.generated.js`；`--check` 門禁 |
| 首屏認知負荷 | **9.0** | onboard 隱藏全圖；單一 DailyPath CTA |
| 路徑清晰度 | **8.4** | next-up + 可點 day pips；主節點仍是單元 |
| 旅程感 / 世界 | **8.2** | 3 世界 + boss + **9 中途地標** + 常駐 Sobo |
| 渲染效能 | **8.3** | patch + connector throttle；全量重建仍在結構變更時發生 |
| 權益敘事 | **8.0** | free 徽章；軟鎖+PRO 清楚；`curriculum.free` 不解鎖捷徑（刻意） |
| a11y / 動效 | **8.5** | aria labels、Reduce Motion、landmark aria-hidden |
| 可維護性 / QA | **9.0** | p0p1／p2／adventure／quality 四道煙測 |

**六席均分 ≈ 8.6**

## 已達標（相對上次評測）

1. 單元 metadata 不再與 curriculum 雙寫漂移  
2. 新用戶首屏不再「半透全圖搶 CTA」  
3. 日課可從地圖直達（路徑粒度下沉一步）  
4. BKT／sync 可用增量 patch，少閃爍  
5. 中途地標補上 Moose-Math 式「地方記憶」  
6. Sobo 常駐 next-up，不再 3 秒飄走  
7. 連線重繪有節流；死 `unit-map` 連結已清

## 仍未到世界第一（下輪 P3 候選）

| 缺口 | 為何重要 | 建議 |
|------|----------|------|
| 主路徑仍以**單元**為泡泡 | Duolingo 下一顆＝下一課 | 展開式 unit→days 為主路徑（可選） |
| 地標不可互動 | 地方感弱於可點地點 | 輕量 lore／小獎勵／語音 |
| patch 未覆蓋章節摺疊結構變更 | 偶發全量 rebuild | 章節 body 虛擬化 |
| i18n 僅 map chrome | 單元 desc 仍在 meta JSON | 長期抽 catalog |
| free 不解鎖捷徑 | 產品可接受但增長可測 | A/B：free 單元可跳讀？ |

## 工程裁決

> **地圖已從「可上架的 Duolingo 克隆」升到「產品級兒童路徑圖（8.6）」。**  
> P0–P2 關閉了信任與首屏事故；要衝 **9.3+**，下一刀是「關卡級主泡泡」而非再堆裝飾。

| Role | Score |
|------|------:|
| Engineering | **92** |
| Kid UX / Product | **90** |
| Content SSOT | **95** |
| Performance | **88** |
| Journey / Delight | **89** |
| QA | **93** |
