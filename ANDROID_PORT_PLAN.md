# Android Port Plan — Sobo Math

**性質**：評估與決策文件。**不實作** Android App。  
**對象**：Ryan Yeung（Ryan Yeung Studio）  
**Repo 調查基準**：`github.com/sisiyeung1126-max/math-games-ios` · `main` @ `0c52949a3`（2026-08-25）  
**涉及付費／合規**：Play Billing 訂閱、Data safety、Families 政策、Meta 安裝／IAP 事件。上線前須 owner 批核文案與 SKU。

本計劃只描述**本 repo 實際有的東西**。不改能量公式（首日 15、每日 +15、上限 15、答題 −1、過關 +2）。PRO 解鎖全部單元以便自由學習（for free learning），包括首日練習；免費使用者仍可循序學完全部 41 單元；教學頁面對所有人開放。不宣稱教育局／官方呈分試卷。

---

## 0. Recommendation（一句決策）

**做 Kotlin 薄殼 + Android `WebView`，在本 monorepo 共用 `MathGames/WebContent/`。**  
不要用 Flutter／React Native 重寫產品。不要做兩套獨立原生 UI。  
退路不是換框架，而是把 WebView 載入從 `file://` 換成 `WebViewAssetLoader`（虛擬 https），並把粵語 TTS 收成原生 `TextToSpeech` 品質問題來修。

第一個可上架切片：家長從 Play **內部測試**安裝 → 入門 → 完成 **單元 1 第 1 關** → 殺行程再開進度仍在。不必等 41 單元逐關人手過完才上傳測試軌道。

---

## 1. 本產品在 repo 裡實際是什麼

Hybrid **iOS** App：薄 Swift 殼載入打包的 HTML/CSS/JS。不是 Flutter、不是 RN。

| 事實 | 本 repo 證據 |
|------|----------------|
| 殼只有 6 個 Swift 檔 | `MathGames/AppDelegate.swift`、`SceneDelegate.swift`、`ViewController.swift`（約 1,448 行）、`JSBridge.swift`、`IAPHelper.swift`、`removed iOS Meta analytics file` |
| 產品幾乎全在 WebContent | `MathGames/WebContent/` ≈ **21 MB**；約 **460** HTML、**233** JS、**41** 題庫 JSON、**231** 個 `day*.html`、**41** 個 `unitN/` |
| 課程 | 香港 P4–P6 KS2 練習；對外 **4,900+ 題**（README：4,958）；**41 單元 · 231 關** |
| 書面語 | `tc` / `sc` / `en`（`MathGames/WebContent/i18n.js`） |
| 語音 | `tts_lang`：`zh-HK` / `zh-CN`（或 TW）/ `en-GB`；與書面語可分開（英文畫面例外，見 §5） |
| 能量 | `MathGames/WebContent/engine/energy-engine.js`：`START_ENERGY=15`、`DAILY_GRANT=15`、`MAX_ENERGY=15`、`COST_QUESTION=1`、`REWARD_LEVEL=2` |
| 日界 | `MathGames/WebContent/engine/hk-date.js` → `Asia/Hong_Kong` |
| 付費 | StoreKit 2 月／年自動續期；免費可**循序**學完 41 單元；PRO＝無限能量、跳關、計時模擬、弱項全鍵。SKU：`com.kwokwaiyeung.mathgames.monthly` / `.yearly`（`IAPHelper.swift`、`docs/SUBSCRIPTION_PRICING.md`） |
| 無帳號、無應用內廣告 | `onboarding.html`、`privacy.html`；雲端同步預設關（`engine/cloud-sync-stub.js` 需 `__HKC_SYNC_ENABLED__`，iOS 殼不注入） |
| Meta | iOS shell no longer links an ads SDK (3.3 (96); see `docs/META_SDK.md`). Do not send nicknames, scores, or questions. |
| 上架身分 | App Store id **6785965928** · bundle **`com.kwokwaiyeung.mathgames`** · team **UWKUQ3VWYJ**。樹內 `Info.plist` 仍是 **2.3 (68)**；店面 live／審核版本以 Connect 為準（任務描述：live 2.5、2.6 in review） |
| 無 iOS Widget | 無 WidgetKit／App Intent target。首頁「widget」是 Web 地圖／數寶 DOM，不是系統桌面小工具 |
| AI 批改 | README：**未植入**。不要當 Android MVP |

`JSBridge.swift` 開頭已寫明：WebContent 呼叫的是 **`window.AndroidApp.*`**，iOS 只是用 WK 注入 shim。這是 ChineseGames 時期留下的契約，不是空話——大量 JS 已走這條路。

---

## 2. Reuse vs rewrite

### 2.1 可原樣（或幾乎原樣）重用

| 區塊 | 路徑 | 為何可重用 |
|------|------|------------|
| 全部課程頁、地圖、入門、數寶、家長報告 | `MathGames/WebContent/**` | 產品 UI 已是 Web |
| 41 題庫 | `MathGames/WebContent/data/questions/unit_01.json` … `unit_41.json` | 靜態 JSON |
| 視覺／quiz／掌握度 | `visuals/`、`engine/quiz-engine.js`、`mastery-engine.js`、`adaptive-engine.js` | 純 JS |
| 能量／連勝／每日任務 | `engine/energy-engine.js`、`streak-engine.js`、`daily-quest.js`、`hk-date.js` | 日界已是 HK；**不要改常數** |
| 書面語＋語音分離 | `i18n.js`、`tts-helper.js` | 邏輯在 JS；殼只需 TTS／持久化 |
| 儲存鏡射契約 | `storage-bridge.js` | 已為 `AndroidApp.saveString` / `getString` 而寫；`scripts/test_swift_bridge.js` 亦測此契約 |
| Paywall UI | `subscribe-cta.js` | 已同時呼叫 `webkit.messageHandlers` **與** `AndroidApp.purchaseMonthly/Yearly/restorePurchases` |
| 音效 | `sfx-engine.js` | Web Audio 合成，**無 mp3** |
| 靜態閘／smoke | `scripts/check_static.sh`、`scripts/smoke_*.js`、`verify_all_golden.sh` | 內容閘與平台無關 |
| 法律頁 URL 模式 | `docs/privacy.html`、`docs/support.html`、Pages | Play 可共用同一套公開 URL，另加 Play 特定段落 |
| 截圖構圖參考 | `store-screenshots/`、`docs/ASC_SCREENSHOTS.md` | 需重拍 Android 機型，不必重做教學內容 |

### 2.2 必須重寫（原生殼）

iOS 這堆**沒有** Android 對應檔，要新寫 Kotlin（建議模組 `android/`，見 §8）：

| iOS | 職責 | Android 對等 |
|-----|------|----------------|
| `ViewController.swift` | WKWebView 載入、cache bust、崩潰恢復、safe area、JS alert/confirm、家長 Face ID、通知排程、分享、IAP 回呼、`loadBundleJSON` | 單一 `MainActivity` + `WebView` + `WebChromeClient` / `WebViewClient` |
| `JSBridge.swift` | 注入 `window.AndroidApp` | 可用 `@JavascriptInterface` **直接**實作同一 API（不必再 shim）。若仍注入 shim，須避免與真實 `AndroidApp` 互踩 |
| `IAPHelper.swift` | StoreKit 2 產品、試用資格、購買、恢復、`Transaction.updates` | Play Billing Library 7/8：`queryProductDetails`、`queryPurchasesAsync`、`PurchasesUpdatedListener` |
| `removed iOS Meta analytics file` | Activate / Subscribe / StartTrial / CompleteRegistration | Facebook Android SDK（同一 Meta App ID） |
| `AppDelegate` / `SceneDelegate` | 啟動、URL、activateApp | `Application` + Activity 生命週期 |
| `Info.plist` / `PrivacyInfo.xcprivacy` | ATS、Face ID 文案、SKAdNetwork、Facebook 鍵 | `AndroidManifest.xml` + Play Data safety |
| `MathGamesUITests` | UserDefaults → WebView 殺行程仍在 | Espresso／UI Automator 同等 2 條 |

Xcode 工程（`MathGames.xcodeproj`）與 entitlements **不要**為 Android 改。iOS 最低版本 15.0 只作對照，與 Play 無關。

### 2.3 小幅 WebContent 補丁（不是重寫產品）

以下 JS **只走 `webkit.messageHandlers`**，Android 殼若只實作 `AndroidApp` 會靜默失敗。應在 port 分支做薄適配（`AndroidApp` fallback），不要複製整份引擎：

| 檔案 | 缺口 |
|------|------|
| `engine/quiz-engine.js`（`loadQuestionsViaBridge`） | `loadBundleJSON` 只打 WK。file 協定載題靠它（iOS XHR status 0 的歷史修復） |
| `engine/reminder-engine.js` | `requestNotifPermission` / `getNotifStatus` / `scheduleReminder` / `cancelReminder` 只打 WK |
| `parent-gate.js` | 原生家長閘 **只在** `__deviceInfo.platform === 'iOS'`。Android 必須設 `platform:'Android'` 並走 `requestParentAuth`，**禁止**跌回網頁算術題（兒童可解） |
| `version-check.js` | App Store lookup + `apps.apple.com`；且 `ENABLE_UPDATE_CHECK = false` |
| `app-store.js` | 寫死 listing `6785965928` |
| `tts-helper.js` | Android 路徑只 `speak(text, isLong)`，**不傳該句 `language`**；iOS 則 per-utterance。粵／英夾雜會錯聲 |
| `sfx-engine.js`、`evolve-fx.js` | haptic 只打 WK `vibrate` |
| `subscribe-cta.js` | 條款鏈是 **Apple Standard EULA**。Play 須改 Google Play 訂閱／ToS（**涉及付費／合規**） |
| `energy-engine.js` | 內嵌 App Store id，評分／商店連結 |

這些是 **數十行級** 補丁，不是課程重寫。

---

## 3. Architecture（建議＋退路＋WebView 誠實清單）

### 3.1 首選：Kotlin 薄殼 + Android WebView

**理由（對準本 repo，不是空泛 hybrid 教條）：**

1. 產品已是 21 MB 靜態 Web App；iOS 殼只有約 2,000 行 Swift。  
2. `window.AndroidApp` 已是 JS 的原生契約（`JSBridge.swift`、`player-core.js`、`storage-bridge.js`、`subscribe-cta.js`）。  
3. 題庫、CPA 視覺、231 關、數百條 `scripts/smoke_*.js` 與 `check_static.sh` 都綁在這份 WebContent。Flutter／RN 等於丟棄這條護欄。  
4. 兩套原生 UI（SwiftUI + Compose 重畫地圖／quiz）成本是「再做一個產品」，不是 port。

**建議工程形狀**

```
math-games-ios/          ← 維持現名；iOS 繼續在此出包
├── MathGames/           iOS 殼 + WebContent（SSOT）
├── android/             新建：Gradle app，assets 由 Gradle 從 ../MathGames/WebContent 複製
├── scripts/             現有內容閘；另加 android 組裝檢查
└── docs/ANDROID_PORT_PLAN.md
```

Gradle `copyWebContent` → `src/main/assets/web/`，避免第二份題庫。

**載入方式（強烈建議不要抄 iOS 的 file://）**

iOS：`webView.loadFileURL(index.html, allowingReadAccessTo: WebContent)`（`ViewController.swift`）。WK 在 file:// 下 **換頁會丟 localStorage**，所以每次 `didFinish` 要把 UserDefaults 灌回 JS（`buildDataSyncJavaScript`）。

Android 應優先：

- `androidx.webkit.WebViewAssetLoader` + 虛擬主機（例如 `https://appassets.androidplatform.net/assets/web/index.html`）
- 好處：XHR／fetch 讀 `data/questions/*.json` 較像普通 https，可能 **不必** 實作 `loadBundleJSON` 作為主路徑（仍建議實作作後備，因 `quiz-engine.js` 已有橋）
- `file:///android_asset/` 在部分 WebView 版本對子目錄 XHR／ES module 仍挑剔，且與 iOS 同樣有路徑與快取坑

首頁入口：iOS 冷啟動載 `index.html`，未入門則 JS `location.replace('onboarding.html')`（`index.html`）。Android 跟同一條，不要原生另做 onboarding。

### 3.2 明確不選

| 方案 | 為何否 |
|------|--------|
| Flutter / RN 重寫 | 要重做 quiz、視覺、地圖、paywall、i18n；現有 smoke 作廢；粵語 TTS 不會因此變容易 |
| 兩套完整原生 App | 41×231 關無共享；Ryan+Cursor 維護不起 |
| Capacitor / Cordova 整包 | 仍要寫 Billing／TTS／家長閘 plugin；多一層升級債；本產品已有明確 `AndroidApp` 契約 |
| 僅 Chrome Custom Tab 開遠端站 | 違反離線、無帳號、題庫打包；亦非現有隱私模型 |

### 3.3 退路（仍不是換框架）

按觸發條件升級，**不要**一開始就 Flutter：

1. **AssetLoader 仍讀不到 JSON** → 實作 `AndroidApp.loadBundleJSON`（對齊 `ViewController` 的 bundle 讀檔 + 路徑穿越防護）。  
2. **粵語 TTS 在目標機不可用** → 偵測 `yue`／`zh-HK` 聲線；引導下載 Google 語音資料；必要時後期加小型離線粵語引擎（體積／授權另批）。**不要**因此重寫課程。  
3. **WebView 在低端機 TTFQ 差** → 對齊 iOS 已做的 splashes／cache bust（`ViewController.invalidateWebCacheIfNeeded`）；量 `docs/PERF_BASELINE.md` 同級指標。仍留 WebContent。

### 3.4 WebView 缺口（必讀）

| 題 | iOS 現況 | Android 風險與做法 |
|----|----------|-------------------|
| **檔案／題庫** | file:// XHR 常 status 0 → `loadBundleJSON` | AssetLoader 優先；保留 bridge 後備；禁止路徑穿越（對齊 `webContentFileURL`） |
| **localStorage vs 檔案** | file:// 換頁不持久 → UserDefaults `str_*` / `progress_*` + `storage-bridge.js` | Chromium localStorage 通常較穩，但清資料／WebView 數據仍會沒。**必須** SharedPreferences（或 DataStore）實作 `saveString`／`getString`／`eraseAllLocalData`，boot 時 fill-missing |
| **TTS** | `AVSpeechSynthesizer`；拒 eloquence／super-compact；粵語 `zh-HK`／`yue` | `android.speech.tts.TextToSpeech`。Google TTS 有 `yue-HK` **視 ROM／下載包**；華為／小米／OPPO 常只有普通話。這是 **產品級風險 #1**（見 §6、§9） |
| **WebView 內 speechSynthesis** | `tts-helper.js` 第三後備 | Android WebView 的 Web Speech **不可靠**（聲線列表空、被殺）。正式路徑必須原生 TTS |
| **IAP** | StoreKit 2；試用由 StoreKit 決定；恢復 `AppStore.sync()` | Play Billing；試用是 base plan 上的 offer；恢復＝`queryPurchasesAsync`。**無** Apple 式家人共享訂閱（見 §5） |
| **返回鍵** | 無實體返回；禁用手勢；`confirm()` 靠 `WKUIDelegate`（註解：沒有它 quiz 離開守衛會當返回壞了） | **必須** `OnBackPressedCallback`：先關 overlay（paywall／parent gate）→ JS 離開守衛 → `WebView.canGoBack()` → 才 `moveTaskToBack`。`WebChromeClient.onJsConfirm` 必做 |
| **Safe area** | WebView **頂**貼 `safeAreaLayoutGuide`、**底**貼螢幕；CSS `env(safe-area-inset-*)` 大量存在（`unit-common.css`、onboarding） | 系統 WebView **不會**自動給 iOS 那種 inset。要 `WindowInsets`（status／nav／cutout）注入 CSS 變數，或 `setPadding` + `viewport-fit=cover` 對照。摺疊機／手勢導航必測 |
| **音訊** | TTS 即使靜音鍵也播（`usesApplicationAudioSession = false`）；SFX＝Web Audio | `AudioFocus` + 勿在 WebView 預設靜音策略下吞掉 TTS；Android 12+ 限制後台播放——本 App 應只在前台朗讀 |
| **硬體返回 vs 手勢** | iOS 已關 WK 前後滑 | 預測性返回（API 36）不要直接 finish Activity 丟掉 Web 歷史 |
| **alert/confirm** | 已接 UIAlert | 不接 `onJsAlert`／`onJsConfirm` 則 quiz／離開流會死 |
| **外連** | http(s) 導航取消 → 家長閘 → `UIApplication.open` | `shouldOverrideUrlLoading` 同樣閘；只准 https／mailto／Play Store intent |
| **WebView 進程被殺** | 最多恢復 3 次 | `onRenderProcessGone` 同等恢復 |
| **檢查器** | Debug `isInspectable` | `WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)` |
| **快取 bust** | 以 `CFBundleVersion` 清 WK disk/memory cache | 以 `versionCode` 清 WebView 快取，避免舊 JS 黏住 |

---

## 4. Feature matrix（iOS → Android）

圖例：✅ 可對等　⚠️ 行為不同須披露　❌ 不要在 v1 承諾　⏭ 刻意延後

| 功能 | iOS 實作 | Android 計劃 | 備註 |
|------|----------|--------------|------|
| 離線課程 | 包內 file:// | 包內 assets | 日常練習零網絡；IAP／Meta／外連除外（`privacy.html` 已如此寫） |
| 無帳號 | 本機 `hkc_players` | 同左 | 不要做 Google 登入 |
| 無應用內廣告 | 無 Ad SDK | 同左 | Meta 只衡量安裝／IAP，不是橫幅廣告 |
| 41 單元循序免費 | JS 地圖解鎖 | **原樣** | **禁止**改成 PRO 才開單元 |
| 能量 15 / −1 / +2 | `energy-engine.js` | **原樣**；日界 `hk-date.js` | PRO 無限來自 `window._isSubscribed`（`storage-bridge.js` `HKCEntitlement`） |
| 香港日曆重置 | `Asia/Hong_Kong` | 同左 | 測試：把裝置時區設為紐約，過 HK 午夜應仍按港日重置 |
| 書面語 tc/sc/en | `i18n.js` `lang` | 同左 | 繁↔简不改 `tts_lang`；**選英文書面語必須改 `en-GB`** |
| 粵／普／英朗讀 | AVSpeech | `TextToSpeech` | 見 TTS 風險 |
| 家長報告 | `parent_report.html` | 同左 | 免費可見全部弱項名稱。PRO 只寫無限能量、跳關、計時模擬測驗、無限次自適應複習、弱項逐項一鍵練習 |
| 匯出 JSON | Blob 下載 | `DownloadListener` 或 `shareText` | `parent_report.html` `#exportEventsBtn`；須家長閘 |
| 分享 | `UIActivityViewController` ← `shareText` | `Intent.ACTION_SEND` | 已有家長閘 |
| 家長閘 | `LAContext` deviceOwnerAuth，TTL 12 分鐘 | `BiometricPrompt` + 裝置憑證（PIN／圖案）；失敗則關閉，**不要**網頁算術題 | 對齊 `parent-gate.js` 的 Kids 規則 |
| 清除本機資料 | `eraseAllLocalData` + 閘 | 同左 | 不需再清 Meta 完成入門旗標（iOS 已移除該分析檔） |
| 學習提醒 | `UNUserNotificationCenter`；07:00–21:00；最多 2 條 | `POST_NOTIFICATIONS`（13+）+ AlarmManager／WorkManager | `reminder-engine.js` 要接 `AndroidApp`；文案仍須家長審（現通知有「呈分試」口吻，**不是**官方卷） |
| IAP 月／年 | StoreKit SKU | Play 產品 ID（建議 `…monthly` / `…yearly`，**Play 與 Apple 目錄分開**） | 價格預設對齊 HK$78 / HK$588，**須 Ryan 確認** |
| 年費 7 日試用 | StoreKit intro；JS 不發明資格 | Play Billing free trial offer | Paywall ribbon 只在 Billing 確認合格時顯示（對齊 `IAPHelper.getProductInfoJSON`） |
| 恢復購買 | `restorePurchases` | `queryPurchasesAsync` + acknowledge | 恢復**不要**打 Meta Subscribe（iOS 已如此） |
| Family Sharing | ASC：兩 SKU Shareable | ⚠️ **Play Family Library 不共享應用內訂閱** | 見 §5.2。可家庭付款，但 entitlement 綁 Google 帳號 |
| 訂閱條款 UI | Apple EULA 鏈 | Play 訂閱政策／獨立 EULA | **涉及付費／合規** |
| TestFlight 軌道 | Internal / External / ASC 審核 | Play：Internal（最多 100）→ Closed → Open → Production | 內部測試 ≈ 內部 TestFlight |
| 桌面 Widget | 無 | ⏭ 不要做 | |
| iCloud／雲同步 | stub 關閉 | ⏭ 不要開 | |
| AI 批改／相機 | 未植入 | ⏭ | |
| 排行榜 | `leaderboard.html` + 家長閘 | 可跟頁；社交意義低 | |
| 橫向 iPad | Info.plist iPad 可橫 | 平板可選；電話鎖定直向對齊 iPhone | |

PRO 對照（**不要改語意**）：無限能量、跳關、計時模擬 20–35 題、無限自適應複習、家長弱項全鍵＋備戰／匯出。免費模擬 10 題。來源：`docs/SUBSCRIPTION_PRICING.md`。

---

## 5. Play Console vs App Store

### 5.1 商店頁語言

iOS 現策（`docs/ASC_COPY.md`、`docs/ASC_COS_PASTE.md`）：**同一支 App、三種語言**——繁體中文（主要）、English (U.K.)、简体中文。**沒有**分開「香港繁中／台灣繁中」兩套描述。簡中須寫**不是人教版**。

Play 上市地語言代碼比 Apple 細：

| Play locale | 建議 |
|-------------|------|
| **zh-HK** | 主推。貼繁中 SSOT（`ASC_COPY.md`），改「App Store」→「Google Play」、訂閱取消路徑、EULA |
| **zh-TW** | 可與 zh-HK 同稿或微調用詞；教學仍是香港課程，勿寫成九年一貫／108 課綱 |
| **zh-CN** | 簡中 SSOT；強調香港課程、**不是人教版**；Play **不是**中國大陸分發方案（見下） |
| **en-GB** | 對齊現有 English (U.K.)；不要開 en-US 以免用詞分裂 |

截圖：Play 要電話（例如 8.x"）＋ 7"／10" 平板（若支援平板）。現有 `store-screenshots/` 是 iOS 安全區，須在 Android 真機／模擬器重拍。Ryan 先審文案再上傳（任務要求）。

### 5.2 訂閱與「家人共享」

| | App Store | Play |
|--|-----------|------|
| 產品 | 自動續期訂閱群組 Premium | Play Billing 訂閱 + base plan + offers |
| 試用 | 年費 7 日 New subscribers | 年費 plan 上設 free-trial offer |
| 恢復 | `AppStore.sync` | `queryPurchasesAsync`；換機同 Google 帳號 |
| 家人 | SKU **Shareable**（`docs/ASC_IAP_SETUP.md`） | **Family Library 不共享 IAP／訂閱**（Google 說明：不能把 in-app purchases 加進 Family Library；家庭付款方式亦**不能**用於訂閱） |

**誠實結論：** Android **做不到** iOS 那種「一個 PRO、全家裝置共用 entitlement」。可做的是：家長用自己的 Google 帳號買、孩子裝置登入同一帳號（學校機常做不到），或接受每帳號一份 PRO。商店與 paywall **不要**寫「家人共享」除非日後有獨立家庭 SKU。此為跨店功能缺口，不是實作疏忽。

### 5.3 Data safety / 私隱

對齊 iOS `PrivacyInfo.xcprivacy` + `privacy.html`：

- 不收集電郵、電話、位置、暱稱到伺服器  
- 本機：進度、能量、掌握度  
- 第三方：Meta App Events（啟動、完成入門、購買／訂閱）  
- **不要**宣稱「完全無第三方」  
- Android：關閉廣告 ID 收集（對齊 iOS `FacebookAdvertiserIDCollectionEnabled = false`）。不在啟動時向兒童要追蹤權限  
- Play Data safety 表：大致為 App 互動、購買紀錄；用途＝分析／廣告成效；不與身分連結（我們這邊）

法律 URL 可續用 GitHub Pages（`docs/PAGES_SETUP.md`）。Play 另需獨立「私隱政策」欄；支援電郵 `sisiyeung1126@icloud.com`。

### 5.4 Target API、16 KB、minSdk

以 2026-08-25 的 Play 規則為準（上架前再核對 Console Help）：

| 項 | 計劃 |
|----|------|
| **targetSdk** | **36**（Android 16）。2026-08-31 起新 App／更新須 target 36 |
| **minSdk** | **26**（Android 8）。覆蓋香港常見家長機；WebView 多半經 Play 更新。除非要遷就更舊平板，不要低於 24 |
| **16 KB page size** | target 35+ 的 64-bit 須支援。純 Kotlin **殼**本身沒問題；**Meta Android SDK 帶 `.so`**。須用已 16 KB 對齊的 Facebook SDK；AGP 8.5.1+。Play 於 **2027-02-01** 起可擋未對齊更新——新 App 一開始就對齊，不要欠債 |
| **64-bit** | 只出 arm64-v8a（+ 需要時 x86_64 模擬器）。不要 32-bit |

### 5.5 Families / Designed for Families

iOS：**不是** Kids Category（`docs/META_SDK.md`），但仍是 P4–P6 兒童使用。

Play：目標年齡勾 **9–12**（及家長）即視作包含兒童 → 必須遵守 [Play Families policies](https://support.google.com/googleplay/android-developer/answer/9893335)。

與本產品相符、應付的：

- 無行為廣告、無第三方廣告 SDK（Meta 衡量 ≠ 應用內廣告；問卷須寫清楚）  
- 購買／外連／通知／清資料：**家長閘**（已有產品設計）  
- 準確私隱政策  
- 若同時勾成人＋兒童：可能要中性年齡閘；本產品是給小四至小六，建議主年齡 9–12，家長為監督者而非「大眾遊戲」  
- Designed for Families **計劃徽章**是額外申請，不是上架硬條件。v1 先合政策，徽章可後補  
- 通知文案、商店圖勿過度幼教化到變成「5 歲以下」錯分

COPPA／兒童資料：無帳號、學習資料本機、Meta 不送學習內容——保持這條，不要為了廣告 MM 而加 SDK。

### 5.6 國家／地區：香港 vs 中國 vs 全球

| 區 | iOS（已決策方向） | Android／Play |
|----|-------------------|----------------|
| 香港 | 主場 | **必上** |
| 台灣 | 有教學 locale（`docs/TW_TEACHING_LOCALE.md`） | 建議上；Play 常用 |
| 中國大陸 | COS：要勾 ASC 供應（`ASC_COS_PASTE.md`）；ICP 另案 | **Google Play 在大陸不可用**。Play 上架中國**不會**讓華為／小米用戶裝到。大陸 Android ＝ 華為 AppGallery 等，屬**另一個 port**（備案、簽章、帳號體系） |
| 全球 | 隨 Apple 供應 | Play 預設可全球；建議：**HK + TW + MO + 東南亞／英語區**，大陸用 Play 排除或乾脆不期待安裝 |

**v1 建議：** Play 供應香港＋台灣＋澳門＋英語主要市場。**不要**把「上架中國」理解成 Play 任務。華為商店列為明確的「不要先做」（§9）。

---

## 6. Analytics（Meta Android 對等，不發明 MMP）

對齊 `docs/META_SDK.md` / `removed iOS Meta analytics file`。**不要**為 v1 加 AppsFlyer／Adjust／Firebase Analytics（除非日後歸因證明 SKAN/Play referrer 不夠，另開合規審查）。

| 用戶時刻 | Meta 事件 | Android 做法 |
|----------|-----------|--------------|
| 安裝／開啟 | `fb_mobile_activate_app` | Facebook SDK auto-log + `AppEvents.activateApp()`（Application／Activity 前台） |
| 入門完成 `hkc_onboarded=1` | `fb_mobile_complete_registration` | 在 `saveString` 鉤子；參數 `fb_registration_method=onboarding`；每安裝一次直至家長清除 |
| 付費月／年（非恢復、非靜默續訂） | `Subscribe` + Purchase | Billing 成功且金額 > 0 後打；對齊 `logSubscribeIfNeeded` 以 transaction id 去重 |
| 年費 intro | `StartTrial` | 僅當該次購買含 trial offer |

**不做：** 暱稱、年級、答題、能量、數寶、廣告 ID。

**Play 歸因：** Google Play Install Referrer 可由 Meta SDK 讀取（對等 iOS SKAdNetwork 的「商店側」）。在 Meta 開發者後台為 Android **登記 package name**（Ryan 決定後才能登）。

**16 KB：** 選用的 `facebook-android-sdk` 版本須已對齊；升級比自己編 NDK 實際。

**Client token：** 與 iOS 相同，放本機設定、**不要**寫進本計劃或公開 issue。Meta App ID 可共用 `4662619940663422`。

**Privacy：** 更新 `privacy.html` 一句「Android 亦傳送同等 App Events」；Play Data safety 勾第三方分析／廣告成效。

---

## 7. Phased plan

工作量以 **一人（Ryan + Cursor）的 person-week** 計，不是日曆排期。假設 WebContent 繼續以 iOS 為 SSOT、Android 只加殼與少量 JS 橋。

### Milestone 0 — 決策（0.5 pw）

Ryan 回答 §10。未回答也可先做 M1（package 用暫定名，**第一次上傳 Play 前必須定死**）。

### Milestone 1 — 殼能開課（約 2 pw）← **第一個可交付切片的核心**

- `android/` Gradle：target 36、min 26、複製 WebContent  
- `WebView` + AssetLoader 載 `index.html`／`onboarding.html`  
- `@JavascriptInterface`：`saveString` / `getString` / `removeString` / `eraseAllLocalData` / `saveProgress`  
- Boot：SharedPreferences → localStorage fill-missing（對齊 `storage-bridge.js` + iOS `didFinish` 同步）  
- `window.__deviceInfo.platform = 'Android'`；`__appBuild`；`__isDevBuild`  
- 返回鍵、`onJsConfirm`、崩潰恢復、直向、insets  
- Debug WebView inspect  

**完成定義：** 內部測試包，冷啟動 → 入門（可跳過暱稱）→ 單元 1 → Day 1 出題並可作答。

### Milestone 2 — 語音＋能量日界＋殺不丟（約 1.5–2 pw）

- 原生 TTS：`zh-HK`／`yue`、`zh-CN`、`en-GB`；`isTtsReady` 分語言（對齊 `window.__nativeTtsReadyByLanguage`）  
- 修正 `tts-helper.js` 把 `language` 傳進 Android `speak`  
- 無聲線時引導安裝（對等 `downloadTtsVoice` 開系統設定）  
- 驗證能量 15/−1/+2 與 HK 午夜（改裝置時區仍用 `HKDate`）  
- 對等 iOS UITest：殺行程後 `hkc_players` 與 `unit1_day1` 分數仍在  

### Milestone 3 — 家長閘＋Play Billing（約 2–2.5 pw）**涉及付費／合規**

- `BiometricPrompt` `requestParentAuth`；Android 上 parent-gate **失敗即關**  
- Billing：月／年、本地化價錢 JSON（對齊 `getProductInfoJSON` 欄位：`monthly`、`yearly`、`yearlyPerMonth`、`yearlyTrialEligible`、`savingsPercent`…）  
- `onPurchaseResult` / `onSubscriptionChanged` / `_isSubscribed`  
- 試用只信 Billing；恢復不打 Subscribe  
- Paywall 條款改 Play（`subscribe-cta.js`）  
- License tester 走通年費試用  

### Milestone 4 — Meta ＋通知＋分享／匯出（約 1.5 pw）

- Facebook Android SDK：activate、registration、subscribe／trial  
- 提醒 bridge + 家長閘 + 07:00–21:00 上限 2 條  
- `shareText`、報告 JSON 下載  
- `openURL` 限 scheme  

### Milestone 5 — Play Console 上架作業（約 1–1.5 pw）

- 內部／封閉測試軌道  
- 商店四語、Data safety、Families 問卷、內容分級  
- 訂閱產品、隱私 URL、截圖（Ryan 審稿）  
- 16 KB 檢查（App Bundle Explorer）  

### Milestone 6 — 狗糧與第一個公開切片（約 1.5–2 pw）

- 真機矩陣：Pixel（Google TTS）、三星、一部中國品牌港行機  
- 單元 1 全 6 關 + 地圖星星 + 家長報告出現弱項名  
- 離線模式（開航模式）完整一關  
- 對照 `docs/STEP1_UNIT1.md` 路徑  

### 第一個「家長能從 Play 裝完單元 1」切片

**必須有：** M1+M2 + 封閉／內部測試連結（不必 Production）。家長閘可用系統 PIN。IAP 可在切片 A 用測試帳號；**Production 前**要 M3–M5。

建議對外敘事：

- **切片 A（狗糧）：** Internal testing，免費路徑完整（能量、單元 1、報告唯讀）  
- **切片 B（軟上架）：** Closed testing + 真錢／測試卡訂閱 + Meta 測試事件  
- **切片 C：** Production HK（+TW 若 M0 同意）

### 風險

| 風險 | 影響 | 緩解 |
|------|------|------|
| 粵語 TTS 在 OEM 沒有 | HK 賣點「粵語讀題」崩 | 啟動偵測；設定頁「下載粵語語音」；列出支援機；必要時後期引擎 |
| AssetLoader／CORS／相對路徑 | 單元 1 空白題 | 先 `smoke_load_questions.js` 邏輯；真機抓 `quiz-engine` 載入；`loadBundleJSON` 後備 |
| Play Families 審核對 Meta SDK | 被拒或要砍 SDK | 問卷寫「無應用內廣告、衡量安裝」；必要時延後 Meta 到第二個版本（會弱化廣告歸因） |
| Billing 與 Apple 價格／試用不一致 | 合規與客服 | 同一 HK 價；文案「以 Google Play 畫面為準」 |
| 無 Family Sharing | 已買 iOS 家庭套餐的家長期望 | 商店與 FAQ 寫明 Android 綁 Google 帳號；**不要**承諾跨店共用 |
| WebView insets／返回 | 「返回壞了／劉海擋標題」 | 對齊 iOS 已踩過的坑（`WKUIDelegate`、safe area 註解） |
| 16 KB + 舊 Meta AAR | 無法上架 | 釘住已對齊版本；CI 查 `.so` 對齊 |
| 內容繼續在 iOS 狂改 | Android 複製過期 | Monorepo 複製 SSOT，禁止 fork WebContent |

---

## 8. Effort（person-weeks）

假設：Ryan 拍板 + Cursor 寫殼；Ryan 做 Play 帳號、截圖審、真機粵語試聽。不含「等審核的日曆」。

| 範圍 | Person-weeks | 包含 |
|------|----------------|------|
| 切片 A：內部測試，學完單元 1 | **6–8** | M0–M2 + 基本閘 + 1 輪真機 |
| 切片 B：可訂閱的封閉測試 | **10–14** | + M3–M4 + License testers |
| 切片 C：Production 對等 iOS 主路徑（通知、報告匯出、四語商店、Families、Meta） | **14–20** | + M5–M6；含緩衝 |
| 粵語 TTS 需自帶引擎 | **+3–6** | 僅當 OEM 方案失敗 |
| 華為／大陸商店 | **另 +8–15** | 不計入上述 |

對照：iOS 殼本身小，但 WebView 細節、Billing、Families、TTS 佔的是「商店＋兒童＋香港語音」，不是地圖 UI。

---

## 9. 不要先 port／不要做的事

1. **不要** Flutter／RN／Compose 重畫 41 單元。  
2. **不要**改能量 15/−1/+2，或每日 cap。  
3. **可以**寫 PRO 解鎖全部單元以便自由學習（for free learning），包括首日練習。免費使用者仍可循序學完全部 41 單元；教學頁面對所有人開放。不要改成只有 PRO 才開單元。  
4. **不要**宣稱 EDB／官方呈分試／TSA 真卷。  
5. **不要**做帳號、雲同步、iCloud 對等（stub 保持關）。  
6. **不要**做應用內廣告、獎勵影片、MMP。  
7. **不要**先做桌面 Widget、Wear、Android Auto。  
8. **不要**先做華為 AppGallery／小米商店／大陸 ICP 包。  
9. **不要**移植 AI 批改／相機 OCR（repo 未植入）。  
10. **不要**為 Android 複製一份題庫目錄。  
11. **不要**在 v1 承諾 Play 家人共享 PRO。  
12. **不要**開 en-US 商店頁與 en-GB 並行（除非 Ryan 要）。  
13. **不要**把 iOS StoreKit 收據拿到 Android 解鎖（跨店帳號不存在）。  
14. **不要**在兒童啟動流程要廣告 ID／AAID。  
15. **不要**為 port 重構 iOS Swift 殼（AGENTS.md：勿隨便改已審殼）。

---

## 10. 只有 Ryan 能答的問題

未答之前，工程可用暫定值，但 **第一次 `bundletool` 上傳 Play 前** 必須鎖 1–2。

1. **Package name？**  
   候選：`com.kwokwaiyeung.mathgames`（與 iOS 對齊，Meta／品牌一致）或 `com.kwokwaiyeung.sobomath` / `com.ryanyeungstudio.sobomath`。  
   **上傳後極難改。** 須在 Meta 後台加 Android 平台。

2. **Play 國家：只香港，還是 HK+TW+全球（排除中國大陸）？**  
   建議：HK+TW+MO 起，再全球（無大陸期望）。

3. **IAP 價格是否對齊 HK$78 / HK$588 與 7 日年費試用？**  
   建議對齊；Play 會按國家顯示本地貨幣。

4. **Repo：本 monorepo 加 `android/`，還是另開 `math-games-android`？**  
   **建議 monorepo**（WebContent 單一 SSOT、現有 smoke 仍跑）。分倉只在需要不同權限／承辦時再考慮，並用 submodule／CI 同步——成本更高。

5. **Play 主年齡：只 9–12，還是 9–12 + 13+ 家長？**  
   影響 Families 問卷與是否要年齡閘。

6. **第一版是否必須粵語 TTS 達 iOS 同級，才准上 Production？**  
   若「必須」，M2 真機閘過不了就不要切片 C。

7. **Meta Android 是否 v1 必備？**  
   若要續打 Meta 應用安裝廣告，要。若只怕 Families，可切片 A 不做 SDK、切片 B 再加。

8. **簽署：Play App Signing 用 Ryan 的 Google Play 開發者帳號（個人 vs 公司 Ryan Yeung Studio）？**  
   與稅務／商家註冊有關，本 repo 無法代決。

9. **是否需要獨立 Play 版私隱／支援頁，或只在現有 HTML 加 Android 段落？**  
   建議同一 URL 加段落，減少 404（Pages 已有過 404 史：`docs/PAGES_SETUP.md`）。

10. **孩子裝置是否假設有 Google 帳號（學校平板常沒有）？**  
    無 Play 帳號則無法裝／無法買 PRO；可只支援有 Play 的家庭機。

---

## 11. 建議的 Android 殼契約（實作時對表，現在不要寫碼）

對齊 `JSBridge.swift` + `ViewController` handlers：

**儲存：** `saveProgress`、`getProgress`、`saveString`、`getString`、`removeString`、`eraseAllLocalData`  
**TTS：** `speak`、`stopSpeech`、`isTtsReady`、`getTtsLanguage`、`setTtsLanguage`、`downloadTtsVoice`  
**訂閱：** `isSubscribed`、`requestPricing`、`purchaseMonthly`、`purchaseYearly`、`restorePurchases`  
**家長：** `requestParentAuth`  
**裝置：** `vibrate`、`shareText`、`openURL`、`getDeviceInfo`、`getAppVersion`、`loadBundleJSON`  
**通知：** `requestNotifPermission`、`getNotifStatus`、`scheduleReminder`、`cancelReminder`  
**可選：** `openLeaderboard`、`log`

JS 回呼：`onSubscriptionChanged`、`onPricingLoaded`、`onPurchaseResult`、`onNativeSpeechEnd`、`hkc-data-synced`、`__bridgeCallbacks[id]`。

注入：`_isSubscribed`、`__nativeTtsReadyByLanguage`、`__mathGamesAppId`（Play 改用 Play 詳情 URL，不要沿用 iTunes id 開評分）。

---

## 12. 與現有閘的關係

| 閘 | Android port 時 |
|----|-----------------|
| `bash scripts/check_static.sh` | 持續必過；WebContent 補丁不可破 |
| `scripts/test_swift_bridge.js` | 已涵蓋 `AndroidApp.saveString` 契約；殼應對齊 |
| `scripts/smoke_load_questions.js` | 載題；AssetLoader 後用真機補一條 |
| `scripts/testflight_gate.sh` / `app_store_submit_gate.sh` | **iOS 專用**；不要拿來擋 Android 合併，另寫 Play 清單即可 |
| `.gitlab-ci.yml` `qa-gate` | 內容閘；Android 組裝可後加 job |

---

## 13. 決策摘要（給 Ryan 勾）

- [ ] **採用** Kotlin + WebView 薄殼、monorepo `android/`、WebContent SSOT  
- [ ] **拒絕** Flutter／RN 重寫作為 v1  
- [ ] **能量與 PRO 語意**與 iOS 相同  
- [ ] **承認** Play 無 Apple 式訂閱家人共享  
- [ ] **承認** 大陸 Android ≠ Google Play  
- [ ] **粵語 TTS** 為最大技術風險，真機閘在 Production 之前  
- [ ] 回答 §10 後才第一次上傳 AAB  

本文件不授權開始改 Swift、不授權改能量、不授權新增 PRO 權益。下一步若批准：另開實作 PR（仍不要在本計劃 PR 夾帶工程）。
