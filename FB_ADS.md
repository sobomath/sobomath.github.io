# Sobo Math · Facebook / Meta 廣告（v1）

> 產品真相：[CEO_STORE_REVIEW.md](CEO_STORE_REVIEW.md) · [ASC_COPY.md](ASC_COPY.md)  
> 文案 SSOT：`scripts/fb_ads_copy.py`  
> 字數閘：`python3 scripts/check_fb_ad_copy_limits.py`  
> 尺寸閘：`python3 scripts/verify_fb_ads.py`  
> 創意：`assets/fb-ads/`  
> 貼上稿：[FB_ADS_PASTE_SHEET.md](FB_ADS_PASTE_SHEET.md)  
> 投放前評測：[FB_ADS_REVIEW.md](FB_ADS_REVIEW.md)  
> 目的地：`https://apps.apple.com/app/id6785965928`  
> 本環境不登入 Ads Manager；此套件供上傳。不改 App 版本號。

---

## 一句策略

家長是買家。Facebook 賣的是「香港課綱練習 + 粵語讀題 + 弱項看得見」，不是官方呈分試、不是作業相機、不是訂閱才給單元。

## 五條廣告角（互不重複）

1. **課綱痛點** — 別地補習 App 對不上香港進度  
2. **粵語讀題** — 繁中畫面 × 粵語朗讀，可分開切  
3. **家長弱項** — 一眼看到卡關技能（寫「掌握度」，不寫 AI）  
4. **免費循序** — 41 單元可學完；能量限速，不是鎖內容  
5. **數寶陪練** — 答題賺經驗，不可課金跳級  

每條對應一張 Feed 4:5、一張 1:1、一張 Story 9:16，以及輪播的一卡。輪播第 5 卡 CTA 改為「前往 App Store」。

## 語言分工

| 位置 | 語體 |
|------|------|
| 畫面疊字 | 繁中**書面語**（與 App／ASC 一致） |
| 主文 · 品牌 | 書面語（Ads 活動 A） |
| 主文 · 社交 | **粵語口語 A/B**（活動 B；勿寫進 App UI） |
| CTA 按鈕 | Meta 預設 `Download` 或 `Learn More` |

## 版位與檔案

| 版位 | 像素 | 資料夾 |
|------|------|--------|
| Feed 主力 | 1080×1350（4:5） | `assets/fb-ads/feed-4x5/` |
| 萬用／輪播 | 1080×1080（1:1） | `square-1x1/` · `carousel-1x1/` |
| Stories／Reels | 1080×1920（9:16） | `stories-9x16/`（主文在 y≈270–1650） |

Meta 建議可見字數：主文 125、標題 40（Feed 短標 27）、說明 27。超過會被「查看更多」截斷——前 125 字必須能獨立成交。

## 受眾（備註，不代投）

- 地區：香港  
- 年齡：28–50（家長）  
- 細分興趣：小學、數學、補習、呈分試（興趣定向，文案仍須非官方免責）  
- 活動類型：優先 **Advantage+ App** → iOS App Store  
- 版位：手動至少上傳 4:5 + 9:16；其餘讓 Advantage+ 用 1:1 補  

## 合規

禁止：官方呈分試／教育局認證、保證升 Band、全圖解、App 名「小學數學大冒險」、3000+／181 關、畫面寫價錢。

可以寫：PRO 解鎖全部單元以便自由學習（for free learning），包括首日練習。免費使用者仍可循序學完全部 41 單元。教學頁面對所有人開放。

呈分試只准「練習／補底 + 非官方」。

**涉及付費／合規**：預設主文不寫 HK$78／HK$588／7 日試用。`fb_ads_copy.py` 的 `PAID_VARIANT` 僅供 owner 批准後另開一則。畫面永遠不寫價錢。

## 畫面來源

疊字用 Noto Sans TC；吉祥物用 App 內 `sobo-baby.png`／`sobo-adult.png`（05 卡用真實「數寶之家」截圖，不再疊一隻以免雙數寶）。產品證明來自 `assets/asc-screenshots/raw/`：

| 角 | 原圖 | 取景 |
|----|------|------|
| 課綱 | `01.png` | 地圖 · 你玩到這裡 · 免費體驗 |
| 粵語 | `06.png` | 繁體書面 × 廣東話朗讀 |
| 家長 | `04.png` | 本週優先補強（掌握度％） |
| 免費 | `02.png` | 能量 11/15 · 可重試不再扣 |
| 數寶 | `03.png` | 青羽形態 · 不可課金跳級 |

## 再生

```bash
python3 scripts/check_fb_ad_copy_limits.py
python3 scripts/compose_fb_ads.py
python3 scripts/verify_fb_ads.py
```
