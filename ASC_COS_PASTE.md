# App Store Connect · Chief of Staff 可貼稿（v2.6）

> 給 Ryan／Chief of Staff **直接複製**。同一支 App、同一個版本、**只這三種語言**。  
> 全文 SSOT 仍是 [`ASC_COPY.md`](ASC_COPY.md)（隱私問卷、審核備註、IAP 長說明）。  
> Live：[`6785965928`](https://apps.apple.com/hk/app/sobo-math/id6785965928) · bundle `com.kwokwaiyeung.mathgames` · SKU `mathgames-hk-2026`  
> **不要**開第二個 App、**不要**開第三個 binary、**不要** bump Info.plist。

---

## 同一支 App · 只加這 3 種語言

1. **繁體中文**＝主要（已有，不要改主要語言）
2. **English (U.K.)**（不要 English (U.S.)）
3. **简体中文**，並且 **上架中國大陸**

這次改口：PR #668 舊稿「先香港／不開大陸」作廢。中國商店 **要開**。

---

## 哪些欄位現在就能改（live 2.4）／哪些要等 2.5

Apple 規則：已上線的本地化，**推廣文本**可隨時改。**名稱、副標題、描述、關鍵字、截圖、What’s New** 要版本處於可編輯（Prepare for Submission）。**新語言**加在 2.5 草稿，隨 2.5 一起上線。本 repo **不**改 `CFBundleShortVersionString`；你在 Connect 開版本號 `2.5` 即可。

| 欄位 | live **2.4 現在就貼** | 開 **2.5** 草稿才貼（跟 binary 一起交） |
|------|----------------------|----------------------------------------|
| 繁中 **推廣文本** | **要貼（P0）** | — |
| English / 简体 **推廣文本** | 語言還沒 live → 不能單獨改 2.4 | **跟 2.5 本地化一起貼** |
| 名稱 `Sobo Math`（三語相同） | 繁中若已是 Sobo Math → 不用動 | 英／簡名稱在 2.5 本地化填 |
| 副標題（三語） | 不可在 2.4 改 | **2.5** |
| 描述（三語） | 不可在 2.4 改（live 仍可能寫錯 15–25） | **2.5** |
| 關鍵字（三語） | 不可在 2.4 改 | **2.5** |
| What’s New | 2.4 多數已鎖 | **2.5** 用下面 2.5 稿 |
| 截圖 6 張 | 不可在 2.4 改 | **2.5**（繁中資料夾；英／簡可先共用繁中） |
| 支援／行銷／隱私 URL | **隨時可改** | — |
| 訂閱顯示名稱 30／描述 45（三語） | 訂閱頁可加本地化，**不必等 binary** | — |
| **定價與供應 → 中國大陸** | **隨時可勾（不必等 binary）** | 建議與 2.5 簡中 **同一天生效**，避免大陸用戶先看到繁中頁 |
| App 資訊 ICP 欄 | 有號就填；沒號留空，**仍勾中國** | 若審核要補件再處理 |
| 次要類別 益智解謎 | App 資訊可改 | — |

**今天 COS 最少做完：** 繁中推廣文本（2.4）＋ Connect 開 2.5 草稿＋加入 English (U.K.) 與简体＋把本頁三語全貼上＋訂閱三語 30/45＋**勾選中國大陸供應**。

---

## 點擊路徑（一次過 · 不要開 3 個 App）

### A. 加語言

1. App Store Connect → 我的 App → **Sobo Math**（id `6785965928`）
2. 左側 **App 資訊** → 本地化語言選單 → **加入本地化**
3. 加 **English (U.K.)** → 儲存 → 再加 **简体中文**
4. 不要加 English (U.S.)、不要加其他歐洲語言
5. 同一個 App → **App Store** → **iOS App**
6. 若沒有可編輯版本：左上 **＋** → iOS App → 版本 **2.5**（只在 Connect 開號）
7. 版本頁右上角語言 → **加入本地化** → 同樣 **English (U.K.)**、**简体中文**

### B. 上架中國（定價與供應，不是語言開關）

1. **定價與供應** → **App 供應狀況** / Availability → **編輯國家或地區**
2. 勾選 **中國大陸**（China mainland）→ 儲存
3. 訂閱兩個 SKU 確認中國也在供應名單（通常跟隨 App；沒有就勾上）
4. 回到 **App 資訊**：若出現 **ICP Filing Number / ICP 備案號**  
   - **有備案號**：填入，須與工信部一致（會顯示在中國產品頁）  
   - **沒有備案號**：**留空仍要勾中國**。Apple 寫的是「部分 App 需要」。本產品無中國伺服器、無帳號、題庫打在包內、主類別＝教育（不是遊戲，不需版號）  
5. 主要類別維持 **教育**。不要改成遊戲。

簡中商店頁 ≠ 自動上架中國；中國開關在「定價與供應」。Ryan 要兩個都開。

---

## 語言 1 · 繁體中文（主要）

### 名稱（30）· 2.5 若已是此名則略過

```
Sobo Math
```

### 副標題（30）· **等 2.5**

```
小四至小六 EDB 41 單元數學練習
```

### 推廣文本（170）· **live 2.4 現在就貼**

```
孩子跟不上學校，往往是課綱對錯了。Sobo Math 按香港小四至小六 41 單元每天練一小步：4,900+ 題、粵普英讀題、家長弱項報告。免費循序學完；PRO 加無限能量與計時模擬。年費可試用（以 App Store 為準）。
```

### 關鍵字（100 · 逗號、不要空格）· **等 2.5**

```
小學數學,小五,教育局,呈分試,弱項,補底,測驗,分數,幾何,小數,家長,香港,學習報告,粵語,讀題,補習,通分,百分數,乘法,除法,模擬試,應用題,面積,周界,TSA
```

### What’s New · **等 2.5**

```
✨ 家長更清楚，孩子更好上手

• 計時模擬改為依年級 20–35 題（免費仍可試 10 題），與 App 內說明一致
• 書面語／朗讀分開切：繁簡英畫面 × 粵普英讀題；關卡頂欄即可換語音
• 工坊式教學：先塗百分格、先對齊烤盤，再答題
• 41 個香港小四至小六單元 · 231 關 · 4,900+ 練習題
• 家長弱項報告一眼看卡關技能，一鍵開練
• PRO：無限能量 · 跳關 · 年費合資格可享 7 日試用
```

### 描述 · **等 2.5**

```
孩子不是不會數，是跟不上學校進度——題目用粵語講、紙上卻是繁中，補習 App 又多是內地／台灣課綱。Sobo Math 按香港教育局 KS2（小四至小六）編成 41 個單元、231 個學習階段，讓孩子沿一條清楚路線每天練一小步。本 App 為獨立產品，並非教育局官方或認可產品。

為什麼家長選我們？
• 對標香港課程，不是亂抽題 — 乘法、分數、小數、度量、幾何、數據、代數，涵蓋 P4–P6 核心範疇
• 4,900+ 練習題 — 配合互動視覺與逐步講解（並非每題均附圖）；答錯有錯因提示
• 繁體／簡體／英文畫面，粵語、普通話、英語朗讀 — 文字與語音可分開選（例如繁中畫面＋普通話）
• 今日學習主線 + 每日任務 + 連勝，養成固定溫習習慣
• 數寶 Sobo 陪練 — 答題賺經驗、收集貼紙；不可課金跳級
• 家長報告 — 免費可見全部弱項名稱，一鍵先練最弱一項
• 離線可用、無第三方廣告、無需註冊；進度存在本機

免費版就能學完
• 全部 41 單元與所有關卡 — 無需訂閱即可循序學習
• 每日能量 — 首日 15 點 · 之後每日 +15（最高 15；答一題 -1、完成關卡 +2；答錯重試不再扣）
• 模擬測驗免費體驗 10 題
• 家長報告全部弱項名稱 + 首項直達練習
• 適合：香港小四至小六學生（約 9–12 歲）與想掌握弱項的家長；在中國大陸／台灣的家庭可用繁簡＋普通話跟上香港學校進度；國際學校可用英文介面

PRO 訂閱（給想多練、想計時、想一次補齊弱項的家庭）
• 無限能量 — 想練就練
• 計時考試模式 — 依年級 20–35 題 + 計時，配合呈分試窗口練習
• 無限自適應複習 — 針對弱項加強
• 家長報告弱項全鍵直達 + 備戰計劃／匯出給老師

呈分試說明
本 App 提供校本風格數學練習及模擬測驗，並非教育局或任何學校的官方呈分試卷。各校自行出卷，請以學校通知為準。題目以選擇題及數字輸入為主，配合日常溫習及弱項追蹤；不等同學校完整書寫試卷格式。

現在就讓數寶陪孩子打開第一個單元。免費開始；年費方案合資格新用戶可享試用（以 App Store 為準）。

—— 訂閱條款 ——
• 訂閱名稱：Premium 訂閱（PRO）
• 方案：月費 HK$78／年費 HK$588（約 HK$49/月，慳 37%）· 年費可享 7 日免費試用（合資格新用戶）
• 其他地區價格以 App Store 當地顯示為準
• 性價比：年費約 HK$49/月；遠低於真人補習（約 HK$150–260/小時）
• 付款：確認購買後從 Apple ID 帳戶扣款
• 續費：當前週期結束前 24 小時內自動扣款；可於「設定 → Apple ID → 訂閱項目」隨時取消
• 取消後仍可使用至當前付費週期結束
• 免費試用未使用部分，於購買訂閱後作廢（如適用）

—— 資料與私隱 ——
• 不要求註冊帳號；不收集電郵、電話或位置
• 學習進度、暱稱、成績均儲存在本機裝置
• 私隱政策：https://sisiyeung1126-max.github.io/math-games-ios/privacy.html
• 使用條款（EULA）：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/

—— 聯絡 ——
sisiyeung1126@icloud.com · Ryan Yeung Studio
```

---

## 語言 2 · English (U.K.)

全部跟 **2.5** 本地化一起貼（含推廣文本）。用 maths，不要 math。

### Name（30）

```
Sobo Math
```

### Subtitle（30）

```
HK P4–P6 EDB Math · 41 Units
```

### Promotional Text（170）· 必須 ≤170 · **等 2.5 語言上線**

```
HK P4–P6 practice: 41 units, 4,900+ questions, Cantonese/Mandarin/English read-aloud. All units free in order. PRO adds energy and timed mocks. Yearly trial if eligible.
```

### Keywords（100 · no spaces）

```
primary,HongKong,P5,practice,exam,fractions,geometry,parent,KS2,Cantonese,TSA,decimal,mock,learn
```

### What’s New · **等 2.5**

```
Parents see more. Children get unstuck.

• Timed mocks are 20–35 questions by year (10 still free)
• Script and voice are separate: Traditional / Simplified / English text × Cantonese / Mandarin / English read-aloud
• Workshop teaching: paint the percent grid, align bakery trays, then answer
• 41 Hong Kong P4–P6 units · 231 stages · 4,900+ questions
• Parent report shows weak skills — one-tap practice
• PRO: unlimited energy · skip ahead · 7-day yearly trial if eligible
```

### Description · **等 2.5**

```
Your child may not be “bad at maths”—they may be using an app built for another curriculum. Sobo Math follows Hong Kong EDB Key Stage 2 (Primary 4–6): 41 units and 231 stages on one clear map. This is an independent app, not an official EDB product.

Why families choose us
• Mapped to HK P4–P6: number, measures, shape, data, algebra
• 4,900+ questions with interactive visuals and step-by-step help (not every item has a diagram)
• Traditional Chinese, Simplified Chinese, and English text; Cantonese, Mandarin, and English read-aloud—script and voice can be set separately
• Daily path, quests, and streaks
• Sobo grows with practice XP (no pay-to-skip)
• Parent report: all weak-skill names free; one-tap practice on the first gap
• Offline lessons, no third-party ads, no account

Free includes every unit in order (daily energy limits how fast). Mock exam: 10 questions free. Energy: 15 on day one, then +15 each Hong Kong calendar day (cap 15; −1 per question, +2 per stage; retries free).

PRO: unlimited energy, skip ahead, timed mocks (20–35 questions by year), unlimited adaptive review, full parent shortcuts and export.

Practice papers here are school-style drills, not official TSA, SSPA, or school exam papers.

Start free. Yearly plan may include a 7-day trial for eligible new subscribers (App Store terms).

Subscriptions: Premium (PRO). Hong Kong reference price monthly HK$78 / yearly HK$588 (~HK$49/mo). Other storefronts show local prices. Payment is charged to the Apple ID at confirmation. Auto-renews unless cancelled at least 24 hours before the period ends in Settings → Apple ID → Subscriptions. Unused trial time is forfeited when you buy (if applicable).

Privacy: no account; progress stays on device.
https://sisiyeung1126-max.github.io/math-games-ios/privacy.html
EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/

Contact: sisiyeung1126@icloud.com · Ryan Yeung Studio
```

---

## 語言 3 · 简体中文（中國商店預設語言）

全部跟 **2.5** 本地化一起貼。誠實寫 **香港课程**，禁止寫人教版／部编／同步内地课标。

### 名称（30）

```
Sobo Math
```

### 副标题（30）

```
小四至小六 EDB 41 单元数学练习
```

### 推广文本（170）· **等 2.5 语言上线**

```
按香港小学课程练数学，不是人教版。41 单元、4,900+ 题、普通话／粤语／英语读题、家长弱项报告。免费可循序学完；PRO 加无限能量与计时模拟。年费可试用（以 App Store 为准）。
```

### 关键字（100 · 逗号、不要空格）

```
小学数学,四年级,五年级,六年级,小五,香港,教育局,呈分试,分数,应用题,几何,小数,家长,粤语,普通话,通分,百分数,乘法,除法,补习,弱项,读题,模拟试,面积,周界
```

### 此版本的新增功能 · **等 2.5**

```
家长更清楚，孩子更好上手

• 计时模拟改为依年级 20–35 题（免费仍可试 10 题），与 App 内说明一致
• 书面语／朗读分开切：繁简英画面 × 粤普英读题
• 工坊式教学：先涂百分格、先对齐烤盘，再答题
• 41 个香港小四至小六单元 · 231 关 · 4,900+ 练习题
• 家长弱项报告一眼看卡关技能，一键开练
• PRO：无限能量 · 跳关 · 年费合资格可享 7 日试用
本课程对标香港教育局，不是人教版或部编教材。
```

### 描述 · **等 2.5**

```
孩子不是不会数，往往是课纲对错了——补习 App 多是人教版或别的地区教材。Sobo Math 按香港教育局 KS2（小四至小六）编成 41 个单元、231 个学习阶段，让孩子沿一条清楚路线每天练一小步。本 App 为独立产品，并非教育局官方或认可产品，也不是人教版／部编同步教材。

为什么家长选我们？
• 对标香港课程，不是乱抽题 — 乘法、分数、小数、度量、几何、数据、代数，涵盖 P4–P6 核心范畴
• 4,900+ 练习题 — 配合互动视觉与逐步讲解（并非每题均附图）；答错有错因提示
• 繁体／简体／英文画面，粤语、普通话、英语朗读 — 文字与语音可分开选（例如简中画面＋普通话）
• 今日学习主线 + 每日任务 + 连胜，养成固定温习习惯
• 数宝 Sobo 陪练 — 答题赚经验、收集贴纸；不可课金跳级
• 家长报告 — 免费可见全部弱项名称，一键先练最弱一项
• 离线可用、无第三方广告、无需注册；进度存在本机

免费版就能学完
• 全部 41 单元与所有关卡 — 无需订阅即可循序学习
• 每日能量 — 首日 15 点 · 之后每日 +15（最高 15；答一题 -1、完成关卡 +2；答错重试不再扣）
• 模拟测验免费体验 10 题
• 家长报告全部弱项名称 + 首项直达练习
• 适合：香港小四至小六学生（约 9–12 岁）；在中国大陆生活、需要跟上香港学校进度的家庭；想用普通话练习香港小学数学的孩子。国际学校可用英文界面。

PRO 订阅（给想多练、想计时、想一次补齐弱项的家庭）
• 无限能量 — 想练就练
• 计时考试模式 — 依年级 20–35 题 + 计时（香港呈分试窗口练习；非官方试卷）
• 无限自适应复习 — 针对弱项加强
• 家长报告弱项全键直达 + 备战计划／导出给老师

呈分试说明
本 App 提供校本风格数学练习及模拟测验，并非教育局或任何学校的官方呈分试卷。各校自行出卷，请以学校通知为准。题目以选择题及数字输入为主，配合日常温习及弱项追踪；不等同学校完整书写试卷格式。

现在就让数宝陪孩子打开第一个单元。免费开始；年费方案合资格新用户可享试用（以 App Store 为准）。

—— 订阅条款 ——
• 订阅名称：Premium 订阅（PRO）
• 方案：香港参考月费 HK$78／年费 HK$588（约 HK$49/月，省 37%）· 年费可享 7 日免费试用（合资格新用户）
• 中国及其他地区价格以 App Store 当地显示为准
• 付款：确认购买后从 Apple ID 账户扣款
• 续费：当前周期结束前 24 小时内自动扣款；可于「设置 → Apple ID → 订阅项目」随时取消
• 取消后仍可使用至当前付费周期结束
• 免费试用未使用部分，于购买订阅后作废（如适用）

—— 资料与隐私 ——
• 不要求注册账号；不收集电邮、电话或位置
• 学习进度、昵称、成绩均储存在本机装置
• 隐私政策：https://sisiyeung1126-max.github.io/math-games-ios/privacy.html
• 使用条款（EULA）：https://www.apple.com/legal/internet-services/itunes/dev/stdeula/

—— 联络 ——
sisiyeung1126@icloud.com · Ryan Yeung Studio
```

---

## 訂閱購買表（三語 · 不必等 binary）

群組顯示名稱：繁 `Premium 訂閱（PRO）` · 简 `Premium 订阅（PRO）` · EN `Premium (PRO)`

| SKU | 繁名稱 | 繁描述（≤45） |
|-----|--------|----------------|
| `com.kwokwaiyeung.mathgames.monthly` | `PRO 月費` | `無限能量、計時模擬、弱項全鍵。按月續訂。` |
| `com.kwokwaiyeung.mathgames.yearly` | `PRO 年費` | `無限能量、計時模擬、弱項全鍵。年繳可試用。` |

简体：`PRO 月费` / `PRO 年费`  
`无限能量、计时模拟、弱项全键。按月续订。`  
`无限能量、计时模拟、弱项全键。年缴可试用。`

English (U.K.)：`PRO Monthly` / `PRO Yearly`  
`Unlimited energy, mocks and parent tools.`  
`Same as monthly. 7-day trial if eligible.`

年費：7 日試用 · New subscribers · Ready to Submit。兩條 SKU **家人共享**。可以寫：PRO 解鎖全部單元以便自由學習（for free learning），包括首日練習；免費使用者仍可循序學完全部 41 單元；教學頁面對所有人開放。

---

## URL（隨時可改）

- 支援：`https://sisiyeung1126-max.github.io/math-games-ios/support.html`
- 行銷：`https://sisiyeung1126-max.github.io/math-games-ios/`
- 隱私：`https://sisiyeung1126-max.github.io/math-games-ios/privacy.html`
- EULA：Apple 標準 `https://www.apple.com/legal/internet-services/itunes/dev/stdeula/`

中國網路可能打不開 GitHub Pages。先貼現網址；若中國審核因隱私頁無法開啟打回，再換中國可訪問鏡像（向 Ryan 要網域）。不要因此取消中國供應。

---

## 不要貼

- 名稱改成「小學數學大冒險」
- AI 批改、雲端同步、官方呈分試／教育局認證
- **3000+**、**181 關**、PRO **15–25 題**
- 人教版／部编／康軒
- Kids Category
- English (U.S.)（今次不要加第四種語言）

可核實：41 單元 · 231 關 · 4,900+ 題 · 免費模擬 10 · PRO 模擬 **20–35** · 能量 15/−1/+2。

驗證：`node scripts/smoke_asc_copy.js`
