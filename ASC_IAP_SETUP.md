# App Store Connect · 訂閱 SKU 設定（P0）

> **Bundle ID（TestFlight）**：`com.kwokwaiyeung.mathgames`  
> **最後更新**：2026-08-21

---

## 一、訂閱群組

| 欄位 | 值 |
|------|-----|
| 參考名稱 | Premium PRO |
| 顯示名稱（繁中） | Premium 訂閱（PRO） |

---

## 二、SKU 清單

| Product ID | 類型 | 香港定價 | 顯示名稱 | 狀態目標 |
|------------|------|----------|----------|----------|
| `com.kwokwaiyeung.mathgames.monthly` | 自動續期 | **HK$78/月** | PRO 月費 | Ready to Submit |
| `com.kwokwaiyeung.mathgames.yearly` | 自動續期 | **HK$588/年** | PRO 年費 | Ready to Submit |

本地化描述（購買表 **顯示名稱 30 / 描述 45**）見 `docs/ASC_COPY.md` 第三節。

| Product ID | 繁中名稱 | 繁中描述（≤45） |
|------------|----------|-----------------|
| `…monthly` | PRO 月費 | 無限能量、計時模擬、弱項全鍵。按月續訂。 |
| `…yearly` | PRO 年費 | 無限能量、計時模擬、弱項全鍵。年繳可試用。 |

English（購買表 30 / 45）：

| Product ID | Name | Description（≤45） |
|------------|------|---------------------|
| `…monthly` | PRO Monthly | Unlimited energy, mocks and parent tools. |
| `…yearly` | PRO Yearly | Same as monthly. 7-day trial if eligible. |

兩條 SKU 開啟 **家人共享（Shareable）**。年費 Introductory Offer：7-day free trial · New subscribers · Ready to Submit。

---

## 三、年費 Introductory Offer（P0 · 必須）

| 欄位 | 值 |
|------|-----|
| Offer 類型 | **Free Trial** |
| 期限 | **7 天** |
| 資格 | 新訂閱者（New Subscribers） |
| 狀態 | **Ready to Submit**（綠燈） |

未設定時，App 內「7 日免費試用」ribbon 會被 StoreKit 隱藏，但 ASC 文案仍提及試用 → **審核 3.1.2 風險**。

---

## 四、Sandbox 驗證

1. ASC → **用戶與訪問** → Sandbox Tester 建立測試 Apple ID  
2. iPhone **設定 → App Store → Sandbox 帳戶** 登入  
3. App 內 Paywall → 年費 → 確認顯示 **7 日免費試用**  
4. 設定 → **恢復購買** → 有 toast 回饋（Build 23+）

---

## 五、Checklist

- [ ] 兩個 SKU 價格 HK$78 / HK$588 已儲存  
- [ ] 年費 **7-day Free Trial** Ready to Submit  
- [ ] 訂閱群組本地化（繁中／简体／English）已填，描述 ≤45  
- [ ] 兩條 SKU **家人共享** 已開  
- [ ] Sandbox 年費試用流程走通  
- [ ] 恢復購買測試通過
