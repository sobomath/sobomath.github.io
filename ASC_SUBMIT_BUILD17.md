# App Store 上架一頁紙 · Build 17（2026-07-05）

> **ARCHIVE · 勿貼到現正 listing。** 現用文案：[`ASC_COPY.md`](ASC_COPY.md)（v3）。本文含已過時的 3000+／181 關／15–25 題，僅供歷史對照。

> **用途**：照順序複製到 App Store Connect，配合 Xcode Archive Build **17**。  
> **分支**：`cursor/release-build17-b270` · **PR #212**  
> **版本**：1.0.0 (17) · **Bundle ID**：`com.kwokwaiyeung.mathgames`

---

## A. Mac 最後步驟（Archive 前）

```bash
cd ~/math-games-ios
git fetch origin cursor/release-build17-b270
git checkout -B cursor/release-build17-b270 origin/cursor/release-build17-b270
grep -A1 CFBundleVersion MathGames/Info.plist | tail -1    # 應為 17
node scripts/trim_day_visuals.js
rm -rf ~/Library/Developer/Xcode/DerivedData/MathGames-*
open MathGames.xcodeproj
```

Xcode：**Release** scheme · **Any iOS Device** · **Clean** → **Archive** → **Upload**  
上傳後等 ASC 處理完成（約 10–30 分鐘），再填下面欄位。

---

## B. App Store Connect — 基本設定

| 項目 | 設定值 |
|------|--------|
| **平台** | iOS |
| **名稱** | Sobo Math |
| **副標題** | 小四至小六 EDB 41 單元數學練習 |
| **Bundle ID** | com.kwokwaiyeung.mathgames |
| **SKU** | mathgames-hk-2026（或你慣用 SKU） |
| **主要語言** | 繁體中文（香港） |
| **類別** | 主要：**教育** · 次要：**益智解謎** |
| **分級** | 4+ |
| **價格** | 免費（Freemium + 訂閱） |
| **供應地區** | 香港（可先 HK only；要擴台灣再加） |

### URL（必須可開啟）

| 欄位 | URL |
|------|-----|
| **隱私權政策** | https://sisiyeung1126-max.github.io/math-games-ios/privacy.html |
| **支援 URL** | https://sisiyeung1126-max.github.io/math-games-ios/support.html |
| **行銷 URL**（選填） | https://sisiyeung1126-max.github.io/math-games-ios/ |

若 404 → GitHub repo **Settings → Pages → Source: GitHub Actions**，push `main` 後等 workflow 綠燈。

---

## C. 版本 1.0.0 · Build 17 — 文案（直接貼）

### 推廣文本（170 字內）

```
全部 41 個 EDB 單元免費學！數寶陪你每日練習，題目支援廣東話／普通話朗讀。PRO 解鎖無限能量、計時模擬測驗（15–25 題）及較多弱項分析（最多 6 項＋3 項優先）。年費享 7 日免費試用。
```

### 描述（完整版）

```
【Sobo Math】專為香港小四至小六學生設計，對齊教育局 KS2 數學課程指引，以 41 個官方學習單元、181 個關卡，讓孩子像玩遊戲一樣穩步建立數感。

🎯 為什麼選我們？
• 41 個 EDB 對標單元 — 由乘法、分數、小數到方程、幾何、統計，涵蓋 P4–P6 核心範疇
• 3000+ 題庫 — 圖像化題目、逐步講解、語音朗讀（廣東話／普通話可切換）
• 今日學習主線 — 每日任務 + 連勝紀錄，養成固定溫習習慣
• 數寶 Sobo — 答題賺經驗，純學習成長（不可課金跳級）
• 家長報告 — 1 項優先弱項（免費）+ 較多弱項分析（PRO，最多 6 項＋3 項優先）
• 離線可用 — 內容打包在 App 內，日常練習無需網絡
• 無第三方廣告 · 無 AI 自動批改 · 資料存於本機

📚 免費版包含什麼？
• 全部 41 單元及所有關卡 — 無需訂閱即可學習
• 每日能量 — 首日 15 點 · 之後每日 +15（最高 15；通關 +2；答錯重試不再扣）
• 模擬測驗免費體驗 10 題
• 家長報告 1 項優先弱項

⭐ PRO 訂閱解鎖
• 無限能量 · 計時模擬（15–25 題）· 無限複習 · 較多家長弱項分析（最多 6 項＋3 項優先）

📝 呈分試說明
本 App 提供校本風格數學練習及模擬測驗，並非教育局或任何學校的官方呈分試卷。

—— 訂閱 ——
• 月費 HK$78 · 年費 HK$588（約 HK$49/月）· 年費可享 7 日免費試用（合資格新用戶）
• 自動續期 · 可隨時於 Apple ID 訂閱項目取消
• 私隱：https://sisiyeung1126-max.github.io/math-games-ios/privacy.html
• 聯絡：sisiyeung1126@icloud.com
```

### 關鍵字（100 字元內）

```
小學數學,小四,小五,小六,教育局,EDB,呈分試,練習,測驗,分數,方程,幾何,家長,香港,KS2,數感
```

### 此版本的新增功能（1.0 首次上架 · Build 17）

```
🎉 Sobo Math 1.0 正式登場！

• 41 個 EDB 單元 · 181 關 · 3000+ 題 · 全部免費學
• 今日學習 + 每日任務 + 數寶 Sobo 陪伴
• 圖像化 CPA 講解 + 廣東話／普通話語音
• 模擬測驗（免費 10 題 · PRO 15–25 題計時）
• 家長弱項報告 + 呈分試窗口提示
• 時分題支援 1330 格式 · 模擬測驗題型優化
• PRO 年費 7 日免費試用
```

---

## D. 訂閱（App 內購買項目）

| Product ID | 類型 | 價格 | 顯示名稱 | 描述 |
|------------|------|------|----------|------|
| `com.kwokwaiyeung.mathgames.monthly` | 自動續期 | **HK$78/月** | PRO 月費 | 無限能量、計時模擬（15–25 題）、無限複習及較多家長弱項分析。按月自動續期。 |
| `com.kwokwaiyeung.mathgames.yearly` | 自動續期 | **HK$588/年** | PRO 年費 | 同上，按年自動續期。新用戶可享 7 日免費試用。 |

**年費 Introductory Offer**

| 欄位 | 值 |
|------|-----|
| 類型 | Free Trial |
| 期限 | 7 天 |
| 資格 | 新訂閱者 |
| 狀態 | **Ready to Submit**（必須綠燈） |

訂閱群組顯示名稱：**Premium 訂閱（PRO）**

---

## E. App 隐私（問卷速填）

| 問題 | 答案 |
|------|------|
| 是否收集資料？ | **否**（或僅「與你無關的資料」— 無追蹤） |
| 是否用於追蹤？ | **否** |
| 是否連結用戶身份？ | **否** |
| 資料是否離開裝置？ | **否**（學習進度存本機） |
| 私隱政策 URL | 見上方 |

---

## F. App 審核資訊

### 出口合規

```
否 — 僅使用標準 HTTPS / 無自訂加密（Info.plist ITSAppUsesNonExemptEncryption = false）
```

### 審核備註（Notes）

```
本 App 為香港小學 P4–P6 數學練習，內容打包在 App 內（WKWebView file://），日常無需登入。

測試 PRO：
1. 進入主畫面 → 能量用完或點「模擬測驗」→ Paywall
2. Sandbox Apple ID 購買年費（7 日試用）

Build 17 · 版本 1.0.0
無帳號 · 進度存本機
私隱：https://sisiyeung1126-max.github.io/math-games-ios/privacy.html
```

### 登入資料

```
無需登入 — 留空
```

---

## G. 截圖（6 張 · 6.7" + SE 各一套）

| # | 畫面 | 主標 | 副標 |
|---|------|------|------|
| 1 | 首頁地圖 | 41 單元 EDB 對標 | 小四至小六 · 全部免費學 |
| 2 | 做題 + 語音 | 3000+ 圖像化題目 | 廣東話／普通話語音朗讀 |
| 3 | 數寶 | 數寶陪你每日練 | 答題賺經驗 · 純學習成長 |
| 4 | 家長報告 | 家長一眼看弱項 | BKT 分析 · 呈分試窗口提示 |
| 5 | 模擬測驗 | 呈分試模擬測驗 | 免費 10 題 · PRO 15–25 題計時 |
| 6 | 概念／visual | 逐步互動講解 | CPA 視覺 · 41 單元全覆蓋 |

詳細疊字規格 → [`ASC_SCREENSHOTS.md`](ASC_SCREENSHOTS.md)

---

## H. 提交前 Checklist

- [ ] Build **17** 已上傳 ASC 並選為此版本
- [ ] privacy / support URL 瀏覽器可開
- [ ] 年費 **7 日試用** Ready to Submit
- [ ] 6.7" + SE 截圖各 6 張
- [ ] 訂閱本地化已填
- [ ] 分級 4+ · 出口合規「否」
- [ ] **添加以供审核** → Submit for Review

---

## I. 英文（選填 · 美國商店若開）

| 欄位 | Copy |
|------|------|
| Subtitle | HK P4–P6 EDB Math · 41 Units |
| Promotional Text | All 41 EDB units free. Sobo guides daily practice with read-aloud. PRO: unlimited energy, timed mock exams (15–25 questions), expanded parent weak-skill report (up to 6). 7-day free trial on yearly plan. |

---

**聯絡**：sisiyeung1126@icloud.com · Ryan Yeung Studio
