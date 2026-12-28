# App Store 截圖疊字（v3）

> 與 [`ASC_COPY.md`](ASC_COPY.md) §五同一套標題。  
> **必傳尺寸（2026）**：iPhone **6.9"** 1320×2868 · iPad **13"** 2064×2752。  
> 舊稿「6.5 + SE 必傳」「3000+ 圖像化」已作廢。

## 品牌

| Token | 色 |
|-------|-----|
| 海軍 | `#0d2137` / `#143a57` |
| 金 | `#ffd54f` |
| 副文 | `#cfd8e3` |
| 白 | `#ffffff` |

版式：畫面上方約 16–22% 為標題帶，**下方為未遮擋的真實 UI**。

## 生成

```bash
# 可選：重擷原圖（需本機 http.server :8080 + Chrome）
# NODE_PATH=/tmp/asc-capture/node_modules node scripts/asc_capture_screenshots.js
# NODE_PATH=/tmp/asc-capture/node_modules node scripts/asc_capture_settings.js

bash scripts/overlay_asc_screenshots.sh
python3 scripts/verify_asc_screenshots.py
```

原圖：`assets/asc-screenshots/raw/01.png`–`06.png`  
產出：`6.9-inch/` · `6.7-inch/` · `6.5-inch/` · `13-inch-ipad/`

## 六張

| 檔 | 主標 | 副標 | 原圖重點 |
|----|------|------|----------|
| 01-home | 41 單元香港課程 | 免費循序學完 · 每日能量有限 | 地圖、你玩到這裡；鎖＝進度不是付費 |
| 02-quiz | 先看懂，再動手 | 4,900+ 題 · 互動視覺講解 | 棒形圖、粵→普、能量 11/15 |
| 03-sobo | 數寶陪你每日練 | 答題賺經驗 · 不可課金跳級 | 青羽形態、去答題餵數寶 |
| 04-parent | 家長一眼看弱項 | 掌握度分析 · 呈分試前補底 | 異分母加法 BKT 28% 等 |
| 05-mock | 考試模式練手感 | 免費試 10 題 · PRO 20–35 題計時 | 練習卷 + 非官方免責 |
| 06-visual | 粵語 · 普通話 · English | 文字與語音可分開切 | 繁體書面 × 廣東話朗讀 |

截圖 5 小字：`非官方呈分試卷 · 校本練習用途`

**English 疊字備用（截圖 1）**：*41 HK Curriculum Units* · *Free in order · Daily energy*

## 禁忌

勿宣稱：舊題量、舊關卡數、舊 App 名「小學數學大冒險」、官方呈分試／教育局徽章、暗示每題都有圖。

可以寫：PRO 解鎖全部單元以便自由學習（for free learning），包括首日練習。免費使用者仍可循序學完全部 41 單元。教學頁面對所有人開放。
