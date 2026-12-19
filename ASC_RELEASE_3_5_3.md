# Sobo Math iOS 3.5.3（Build 113）App Store Connect 增長發版手冊

> **合規基線**：Made for Kids（兒童類別）· **Data Not Collected** · 無廣告 · 無第三方 SDK · 全站零寫死訂閱價格  
> **App Store ID**：`6785965928` · **Bundle ID**：`com.kwokwaiyeung.mathgames`  
> **對應二進位**：`3.5.3 (Build 113)`（已上載 App Store Connect）

---

## 一、三語版本更新內容（What's New · 貼至 3.5.3）

### 繁體中文（主要 · zh-Hant）

```text
3.5.3 全面穩定與教學體驗升級：

• 數學為本單元標題與互動橋接：清晰呈現香港小四至小六 41 單元核心數學概念，配合互動圖解由實物操作自然過渡至正式算式。
• 多位子女進度獨立保存：家庭內不同學習檔案各自獨立追蹤 BKT 掌握度與練習進度，切換檔案互不干擾，並強化私人 iCloud 同步穩定性。
• 香港英文小學（EMI）完整支援：73 類動態練習與互動題庫全面升級純香港英文數學用語。
• 題庫精校與性能優化：消除同日重複題幹、補齊全部題庫錯因回饋，並優化原生系統架構與記憶體管理。
```

### 简体中文（zh-Hans · 含非人教版说明）

```text
3.5.3 全面稳定与教学体验升级（按香港小学小四至小六课程编排，不是人教版）：

• 数学为本单元标题与互动桥接：清晰呈现香港小四至小六 41 单元核心数学概念，配合互动图解自然过渡至正式算式。
• 多位子女进度独立保存：同一设备不同学习档案各自独立追踪掌握度与进度，互不干扰，并强化私人 iCloud 同步稳定性。
• 香港英文小学（EMI）完整支持：全部动态练习题库全面升级地道香港英文数学用语。
• 题库精校与性能优化：消除同日重复题干、补齐错因反馈，并优化系统稳定性。
```

### English (U.K.)（en-GB）

```text
3.5.3 Pedagogy, Stability & HK EMI Upgrade:

• Math-first unit titles and concreteness-fading visual bridges across all 41 Hong Kong P4–P6 (KS2) units.
• Isolated multi-child mastery tracking: each learner profile keeps its own BKT mastery state with improved private iCloud sync reliability.
• Full HK EMI English coverage across all 73 dynamic question generators and interactive prompts.
• Deduplicated question banks, complete bilingual misconception feedback, and modularized native iOS stability improvements.
```

---

## 二、ASO 副標與推廣文本建議（可於 ASC 隨時更新）

| 語言 | 欄位 | 建議文案 | 策略重點 |
|---|---|---|---|
| 繁中 | 副標題（≤30） | `小四至小六香港數學·粵語讀題` | 鎖定「香港數學＋粵語」最高意圖詞 |
| 繁中 | 推廣文本（≤170） | `香港小四至小六 41 單元（4,900+ 題）：1,012 題先列式再作答＋不洩底 2 段提示＋互動圖解＋家長 A4 弱項紙。免費循序學完；粵普英讀題；無廣告。` | 直打 3.5.x 核心差異化 |
| English (U.K.) | Subtitle（≤30） | `HK P4–P6 Maths · EDB & EMI`（26 字元） | 搶佔香港英小 EMI 家長搜尋詞（比舊版 `Cantonese` 更對準英小買家） |
| English (U.K.) | Promotional Text（≤170） | `41 HK P4–P6 (EDB) units, 4,900+ Qs, guided set-up-first word problems, non-spoiler hints & A4 weak-spot worksheets. Full EMI English + Cantonese audio. Ad-free.` | 160 字元內講齊全部賣點 |

---

## 三、Apple 原生零私隱歸因設定（100% 符合 Kids Category）

> 由於 Sobo Math 屬 Made for Kids 且嚴守 `Data Not Collected`，**絕不接第三方分析或廣告追蹤 SDK**。改用以下 Apple 官方原生工具衡量獲客與轉換：

### 1. App Store Connect Campaign Links（`pt` + `ct`）
1. 登入 App Store Connect → **App 分析（App Analytics）** → **來源（Sources）** → **活動（Campaigns）** → 複製您的 **Provider Token（`pt`）**。
2. 將該數字填入 [docs/asc-campaign.js](asc-campaign.js) 的 `ASC_PROVIDER_TOKEN = '你的pt數字'`（並同步至 `sobomath.github.io`）。
3. 全站已預埋以下標準 `ct` 標籤，可直接於 ASC 後台對比各入口安裝與收益：
   - `web_home_nav` / `web_home_hero`（官網首頁）
   - `web_try_nav` / `web_try_cta` / `web_try_celebrate`（互動試玩頁與完成慶祝條）
   - `ws_index_nav` / `ws_index_cta`（41 單元工作紙目錄）
   - `ws_u01` .. `ws_u41`（個別單元工作紙頁，找出 SEO 轉化最強課題！）
   - `share_card`（家長 WhatsApp 進步海報 QR 導流）

### 2. 三組 Custom Product Pages（CPP · 配合 Meta 廣告分流）
於 App Store Connect → **自訂產品頁面（Custom Product Pages）** 建立 3 個頁面，每頁均為獨立官方 URL（`?ppid=...`），Meta 廣告按受眾直連對應頁面：

| CPP 名稱 | 目標受眾 | 首 2 張截圖順序 | 推廣重點 |
|---|---|---|---|
| **CPP-1 津校粵語家長** | 香港津校／直資中文班 P4–P6 | `asc-01-guided-word` → `asc-02-proactive-hint` | 「先列式・再作答」＋廣東話讀題＋不洩底提示 |
| **CPP-2 英小 EMI 家長** | 香港英文小學／直資英班 P4–P6 | `asc-05-trilingual-en` → `asc-01-guided-word` | 全英文香港 EDB 課程＋雙語即時切換 |
| **CPP-3 考前補底與練習紙** | 測驗／呈分試季焦慮家長 | `asc-04-parent-worksheet` → `asc-06-mock-exam` | BKT 弱項清單＋離線 A4 弱項練習紙＋計時模擬（附非官方免責） |
