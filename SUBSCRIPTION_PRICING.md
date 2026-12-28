# 訂閱定價 SSOT · Sobo Math

> **最後更新**：2026-12-15 · **Build**：137（對齊 3.7.12）
> **Bundle ID**：`com.kwokwaiyeung.mathgames`（App Store ID `6785965928`）

---

## 方案一覽

| 方案 | Product ID | 定價 | 試用 | 自動續期 |
|------|------------|------|------|----------|
| **月費 PRO** | `com.kwokwaiyeung.mathgames.monthly` | **HK$78／月** | 無 | 每月 |
| **年費 PRO** | `com.kwokwaiyeung.mathgames.yearly` | **HK$588／年**（≈ HK$49／月，慳 37%） | **7 日免費試用**（合資格新訂閱者） | 每年 |

實際扣款金額以 App Store 本地化顯示為準；Paywall 會透過 StoreKit 2 載入 `displayPrice`。

---

## 免費 vs PRO

| 功能 | 免費 | PRO |
|------|------|-----|
| 41 單元關卡 | 循序解鎖（可循序學完全部） | 可自由跳關 + 無限練習 |
| 每日能量 | 首日 15 · 每日 +15（最高 15） | 無限 |
| 模擬測驗 | 體驗 10 題 | 計時模擬（依年級 20–35 題） |
| 自適應複習 | 每日 1 次 | 無限 |
| 家長弱項報告 | 全部弱項名稱 + 首項直達練習 | 弱項全鍵直達 + 備戰計劃／匯出給老師 |

---

## 程式碼對照

| 位置 | 用途 |
|------|------|
| `MathGames/IAPHelper.swift` | Product ID、StoreKit intro-offer eligibility、`getProductInfoJSON()`；沒有實際 free-trial offer 時不顯示試用 |
| `MathGames/ViewController.swift` | `purchaseMonthly` / `purchaseYearly` / `restorePurchases` bridge |
| `MathGames/WebContent/subscribe-cta.js` | Paywall UI、StoreKit 本地化定價、`onPurchaseResult` |
| `docs/ASC_COPY.md` | App Store 描述、訂閱本地化文案 |
| `docs/support.html` · `MathGames/WebContent/support.html` | 支援頁訂閱資訊 |

---

## App Store Connect 設定

1. **訂閱群組**：Premium（PRO）
2. **年費 Intro Offer**：Free Trial · **7 days** · New subscribers · Ready to Submit
3. **本地化**：顯示名稱／描述見 `docs/ASC_COPY.md` 第三節（30／45 字元）
4. **審核備註**：Sandbox Apple ID 測年費試用流程（見 `ASC_COPY.md` 第九節）
5. **家人共享**：兩條 SKU 都開 Shareable

---

## 購買／恢復 UX（Build 64）

Native → JS callback：`onPurchaseResult(success, reason)`

| reason | 含義 | 用戶提示 |
|--------|------|----------|
| （成功） | 訂閱或恢復成功 | 訂閱成功！已解鎖無限能量 |
| `cancelled` | 用戶取消 | 不顯示 toast |
| `products_unavailable` | StoreKit 未載入 SKU | 暫時無法載入訂閱方案 |
| `restore_not_found` | 恢復後無有效 entitlement | 找不到有效訂閱 |
| `pending` | 購買待處理 | 購買待處理，請稍後查看 App Store |
| `error` / `unknown` | 其他失敗 | 訂閱未完成 |
