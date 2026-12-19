# App Store 上架一頁紙 · Build 23（2026-07-06）

> **ARCHIVE · 勿貼到現正 listing。** 現用文案：[`ASC_COPY.md`](ASC_COPY.md)（v3）· [`ASC_PASTE_SHEET.md`](ASC_PASTE_SHEET.md)。  
> 本文保留 Build 23 當時數字，含已過時的 15–25 題等，僅供歷史對照。

> **用途**：照順序複製到 App Store Connect，配合 Xcode Archive Build **23**。  
> **分支**：`cursor/release-build17-b270`（含 PR #217 訂閱／文案）  
> **版本**：1.0.0 (23) · **Bundle ID**：`com.kwokwaiyeung.mathgames`

---

## A. Mac 最後步驟（Archive 前）

```bash
cd ~/math-games-ios
git fetch origin cursor/release-build17-b270
git checkout -B cursor/release-build17-b270 origin/cursor/release-build17-b270
grep -A1 CFBundleVersion MathGames/Info.plist | tail -1    # 應為 23
bash scripts/verify_archive_build.sh
node scripts/smoke_testflight_ux_clarity.js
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

## C. 版本 1.0.0 · Build 23 — 文案（直接貼）

### 推廣文本（170 字內）

```
全部 41 個 EDB 單元免費學！數寶陪你每日練習，題目支援廣東話／普通話朗讀。PRO 解鎖無限能量、計時模擬測驗（15–25 題）及較多弱項分析（最多 6 項＋3 項優先）。年費享 7 日免費試用。
```

### 描述

完整版見 [`ASC_COPY.md`](ASC_COPY.md) 第二節（含 HK$78／HK$588 訂閱條款）。

### 關鍵字（100 字元內）

```
小學數學,小四,小五,小六,教育局,EDB,呈分試,練習,測驗,分數,方程,幾何,家長,香港,KS2,數感
```

### 此版本的新增功能（Build 23 · TestFlight／審核更新）

```
✨ TestFlight 更新（Build 23）

• 訂閱／恢復購買失敗時顯示明確提示（找不到訂閱、SKU 未載入等）
• 支援頁與 Paywall 同步 HK$78 月費 · HK$588 年費 · 7 日試用說明
• 修正入門測評題目在深色背景下的可讀性
• 修正 Unit 41 統計圖教學、返回主頁與答題時 PRO 橫幅遮擋
```

---

## D. 訂閱（App 內購買項目）

定價 SSOT → [`SUBSCRIPTION_PRICING.md`](SUBSCRIPTION_PRICING.md)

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

---

## E. App 隐私 · F. 審核備註 · G. 截圖 · H. Checklist

與 [`ASC_SUBMIT_BUILD17.md`](ASC_SUBMIT_BUILD17.md) 相同；審核備註中 Build 改為 **23**，並註明訂閱測試可驗證「恢復購買」失敗提示。

### 提交前 Checklist（Build 23）

- [ ] Build **23** 已上傳 ASC 並選為此版本
- [ ] privacy / support URL 瀏覽器可開（support 頁含 HK$78／HK$588）
- [ ] 年費 **7 日試用** Ready to Submit
- [ ] 6.7" + SE 截圖各 6 張
- [ ] 訂閱本地化已填
- [ ] TestFlight：Paywall 顯示 StoreKit 價格；恢復購買有 toast 回饋
- [ ] **添加以供审核** → Submit for Review

---

**聯絡**：sisiyeung1126@icloud.com · Ryan Yeung Studio
