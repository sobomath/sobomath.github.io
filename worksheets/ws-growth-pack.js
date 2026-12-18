/* ws-growth-pack.js — Ryan Yeung Studio A4 Worksheet PLG & QR Print Upgrade
 * Drop into /worksheets/ws-growth-pack.js and include <script src="ws-growth-pack.js" defer></script>
 * 100% cookie-free, zero third-party trackers, privacy-safe Apple App Store Connect pt=128690758 attribution.
 *
 * Upgrades included:
 *  1. High-contrast 74px print-safe QR upgrade on Page 1 (.print-qr-footer) for B&W printers & WhatsApp photos
 *  2. NEW Page 2 Parent Answer-Sheet Dual-App QR Footer (.ans-box) — converts parents right when checking mistakes!
 *     (Left QR: Sobo Math | Right QR: 小學中文大冒險 AI 紅筆作文批改)
 *  3. One-tap "💬 WhatsApp 轉發家長群" viral share button in .toolbar (auto-adapts to current unit & TC/SC/EN)
 *  4. Web cross-sell companion strip under .app-cta for 《小學中文大冒險》 & Ryan Yeung Studio Hub
 */
(function () {
  'use strict';

  // Ryan Yeung Studio 分齡導覽落地頁（已部署於 sobomath.github.io/studio/）
  var STUDIO_HUB_URL = 'https://sobomath.github.io/studio/?utm_source=worksheets&utm_medium=web_cross';

  var QR_SOBO_P1 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 41 41\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h41v41H0z\"/><path stroke=\"#000000\" d=\"M2 2.5h7m2 0h1m2 0h1m1 0h2m1 0h2m1 0h1m1 0h1m4 0h1m2 0h7M2 3.5h1m5 0h1m7 0h2m1 0h3m3 0h2m2 0h2m1 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h1m3 0h1m1 0h1m2 0h7m4 0h1m1 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m1 0h1m5 0h2m1 0h3m4 0h5m1 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3m3 0h2m1 0h1m1 0h1m4 0h1m1 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m1 0h7m1 0h1m1 0h1m3 0h1m1 0h4m2 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 9.5h4m3 0h2m4 0h2m1 0h1m1 0h2M2 10.5h1m1 0h5m2 0h2m1 0h2m4 0h1m1 0h6m1 0h2m1 0h5M3 11.5h1m1 0h1m3 0h1m1 0h2m1 0h5m6 0h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h1M3 12.5h2m1 0h5m1 0h1m1 0h1m4 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h5M2 13.5h4m3 0h4m2 0h2m1 0h3m2 0h4m2 0h4m5 0h1M8 14.5h2m5 0h2m3 0h1m1 0h1m1 0h1m1 0h7m1 0h2m1 0h2M3 15.5h1m3 0h1m1 0h1m1 0h1m1 0h2m1 0h2m1 0h1m3 0h1m1 0h1m4 0h2m1 0h1m4 0h1M2 16.5h2m1 0h1m1 0h2m1 0h2m1 0h7m7 0h9m2 0h1M2 17.5h3m4 0h3m1 0h3m2 0h3m1 0h1m1 0h2m1 0h1m1 0h1m3 0h2m2 0h2M3 18.5h1m3 0h2m3 0h1m2 0h1m1 0h2m4 0h3m3 0h2m1 0h1m3 0h1m1 0h1M3 19.5h2m1 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m1 0h3m1 0h1m1 0h1m2 0h1m1 0h1m1 0h3M4 20.5h3m1 0h2m1 0h1m3 0h4m2 0h1m1 0h1m4 0h3m1 0h2m1 0h1m1 0h2M2 21.5h1m3 0h2m2 0h2m2 0h2m1 0h1m3 0h6m1 0h1m1 0h1m1 0h1m2 0h1m2 0h1M5 22.5h1m2 0h1m1 0h1m1 0h1m2 0h1m1 0h5m2 0h1m1 0h2m1 0h1m1 0h2m1 0h2M6 23.5h1m2 0h3m2 0h1m3 0h1m1 0h7m3 0h2m3 0h1m1 0h2M2 24.5h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h3m2 0h1m1 0h1m1 0h1m4 0h3m1 0h5m1 0h1M3 25.5h1m2 0h1m4 0h2m1 0h3m7 0h1m2 0h1m2 0h2m1 0h2m2 0h1M4 26.5h2m1 0h2m2 0h1m2 0h1m1 0h2m2 0h4m1 0h4m1 0h3m3 0h1m1 0h1M2 27.5h1m2 0h1m1 0h1m2 0h1m1 0h1m2 0h4m4 0h1m2 0h2m2 0h1m1 0h2m1 0h2M2 28.5h1m1 0h2m2 0h2m1 0h1m2 0h1m1 0h1m5 0h2m3 0h4m1 0h1m1 0h5M2 29.5h1m1 0h2m3 0h2m1 0h4m2 0h1m4 0h1m1 0h1m4 0h1m1 0h2m2 0h1m1 0h1M2 30.5h1m4 0h2m1 0h2m1 0h1m1 0h2m3 0h1m3 0h1m1 0h10m2 0h1M10 31.5h1m2 0h13m3 0h2m3 0h2m2 0h1M2 32.5h7m5 0h1m2 0h1m1 0h1m2 0h2m3 0h2m1 0h1m1 0h1m1 0h1m1 0h3M2 33.5h1m5 0h1m1 0h1m1 0h2m3 0h1m1 0h5m1 0h1m2 0h3m3 0h2m1 0h1M2 34.5h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h3m2 0h1m1 0h1m1 0h1m2 0h7m1 0h3M2 35.5h1m1 0h3m1 0h1m1 0h1m5 0h2m1 0h2m1 0h2m1 0h1m4 0h3m1 0h3M2 36.5h1m1 0h3m1 0h1m1 0h6m1 0h2m1 0h2m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1M2 37.5h1m5 0h1m3 0h1m2 0h3m2 0h4m4 0h1m3 0h1m1 0h1m1 0h1m1 0h1M2 38.5h7m1 0h4m3 0h1m3 0h1m4 0h3m1 0h2m2 0h1m1 0h3\"/></svg>";
  var QR_SOBO_P2 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 41 41\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h41v41H0z\"/><path stroke=\"#000000\" d=\"M2 2.5h7m2 0h1m1 0h2m1 0h2m1 0h1m5 0h1m3 0h1m2 0h7M2 3.5h1m5 0h1m4 0h2m1 0h2m1 0h2m1 0h1m3 0h1m2 0h2m1 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h5m2 0h4m3 0h1m1 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h1m2 0h2m5 0h5m1 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3m2 0h3m1 0h1m1 0h1m4 0h1m1 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m1 0h1m1 0h3m3 0h2m4 0h1m1 0h4m2 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 9.5h2m1 0h1m1 0h6m5 0h1m1 0h2M2 10.5h1m1 0h5m2 0h1m3 0h1m2 0h1m4 0h3m1 0h1m1 0h2m1 0h5M5 11.5h1m4 0h3m1 0h2m1 0h1m2 0h1m1 0h1m1 0h4m2 0h1m2 0h1m1 0h1m1 0h1M3 12.5h1m1 0h6m1 0h1m4 0h3m1 0h1m2 0h1m3 0h1m1 0h1m1 0h1m1 0h5M2 13.5h4m5 0h3m1 0h3m1 0h7m3 0h4m5 0h1M8 14.5h1m6 0h3m2 0h3m1 0h1m1 0h7m1 0h2m1 0h2M2 15.5h2m2 0h2m1 0h1m1 0h1m1 0h5m5 0h1m1 0h1m4 0h2m1 0h1m4 0h1M5 16.5h4m1 0h1m2 0h3m1 0h2m1 0h1m3 0h1m2 0h9m2 0h1M2 17.5h3m4 0h2m2 0h2m3 0h1m3 0h4m1 0h1m1 0h1m3 0h2m2 0h2M7 18.5h2m3 0h1m1 0h1m1 0h2m2 0h1m1 0h5m2 0h2m1 0h2m2 0h1m1 0h1M5 19.5h2m2 0h1m1 0h1m2 0h2m1 0h2m4 0h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h3M4 20.5h1m1 0h1m1 0h1m2 0h1m1 0h4m5 0h2m1 0h2m1 0h3m1 0h2m1 0h1m1 0h2M2 21.5h1m2 0h3m2 0h2m1 0h1m1 0h1m2 0h1m4 0h3m2 0h1m1 0h1m1 0h1m2 0h1m2 0h1M5 22.5h1m2 0h1m1 0h1m1 0h2m1 0h1m2 0h3m3 0h1m1 0h2m1 0h1m1 0h2m1 0h2M2 23.5h1m3 0h1m2 0h3m2 0h1m3 0h9m3 0h2m3 0h1m1 0h2M3 24.5h2m1 0h1m1 0h1m1 0h1m2 0h4m1 0h2m2 0h1m4 0h3m1 0h5m1 0h1M3 25.5h1m2 0h2m6 0h1m4 0h2m3 0h1m2 0h1m2 0h2m1 0h2m2 0h1M2 26.5h5m1 0h1m1 0h1m1 0h1m2 0h1m1 0h2m2 0h1m1 0h3m1 0h2m1 0h3m3 0h1m1 0h1M2 27.5h1m2 0h1m1 0h1m4 0h2m1 0h1m1 0h1m2 0h1m1 0h3m1 0h2m2 0h1m1 0h2m1 0h2M2 28.5h1m1 0h2m2 0h4m1 0h1m2 0h3m2 0h1m1 0h1m2 0h5m1 0h1m1 0h5M2 29.5h1m9 0h4m1 0h1m3 0h3m1 0h1m4 0h1m1 0h2m2 0h1m1 0h1M2 30.5h1m1 0h1m2 0h2m1 0h2m3 0h3m2 0h2m2 0h1m1 0h10m2 0h1M10 31.5h1m2 0h6m1 0h6m3 0h2m3 0h2m2 0h1M2 32.5h7m2 0h2m1 0h4m2 0h1m1 0h1m4 0h2m1 0h1m1 0h1m1 0h1m1 0h3M2 33.5h1m5 0h1m1 0h2m1 0h1m1 0h3m3 0h2m1 0h2m2 0h3m3 0h2m1 0h1M2 34.5h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h3m2 0h2m1 0h1m1 0h1m2 0h7m1 0h3M2 35.5h1m1 0h3m1 0h1m1 0h1m1 0h2m3 0h3m3 0h1m1 0h1m4 0h3m1 0h3M2 36.5h1m1 0h3m1 0h1m1 0h4m1 0h1m4 0h1m2 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1M2 37.5h1m5 0h1m3 0h1m1 0h3m1 0h1m1 0h1m2 0h1m4 0h1m3 0h1m1 0h1m1 0h1m1 0h1M2 38.5h7m1 0h3m13 0h3m1 0h2m2 0h1m1 0h3\"/></svg>";
  var QR_CN_P2   = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 41 41\" shape-rendering=\"crispEdges\"><path fill=\"#ffffff\" d=\"M0 0h41v41H0z\"/><path stroke=\"#000000\" d=\"M2 2.5h7m4 0h2m3 0h3m1 0h1m1 0h1m4 0h1m2 0h7M2 3.5h1m5 0h1m2 0h4m3 0h4m3 0h2m2 0h2m1 0h1m5 0h1M2 4.5h1m1 0h3m1 0h1m1 0h2m6 0h8m4 0h1m1 0h1m1 0h3m1 0h1M2 5.5h1m1 0h3m1 0h1m1 0h1m6 0h5m4 0h5m1 0h1m1 0h3m1 0h1M2 6.5h1m1 0h3m1 0h1m1 0h2m1 0h5m2 0h2m1 0h1m1 0h1m4 0h1m1 0h1m1 0h3m1 0h1M2 7.5h1m5 0h1m1 0h1m2 0h2m1 0h3m1 0h1m3 0h1m1 0h4m2 0h1m5 0h1M2 8.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M10 9.5h7m6 0h2m1 0h1m1 0h2M2 10.5h1m1 0h5m3 0h2m1 0h2m3 0h1m1 0h6m1 0h2m1 0h5M3 11.5h1m1 0h1m1 0h1m1 0h1m3 0h2m2 0h2m6 0h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h1M2 12.5h3m2 0h2m1 0h2m1 0h2m7 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h5M5 13.5h2m6 0h1m2 0h1m1 0h1m1 0h1m2 0h4m2 0h4m5 0h1M5 14.5h1m1 0h4m2 0h1m2 0h1m3 0h1m1 0h1m1 0h1m1 0h7m1 0h2m1 0h2M3 15.5h2m1 0h1m2 0h2m3 0h1m2 0h1m1 0h1m3 0h1m1 0h1m4 0h2m1 0h1m4 0h1M2 16.5h2m1 0h2m1 0h2m1 0h5m1 0h3m7 0h9m2 0h1M4 17.5h1m2 0h1m4 0h1m5 0h3m1 0h1m1 0h2m1 0h1m1 0h1m3 0h2m2 0h2M2 18.5h1m2 0h2m1 0h1m1 0h3m3 0h3m4 0h4m2 0h2m1 0h1m3 0h1m1 0h1M2 19.5h2m5 0h4m3 0h2m1 0h2m1 0h4m2 0h1m2 0h1m1 0h1m1 0h3M3 20.5h1m1 0h1m2 0h1m2 0h1m1 0h1m1 0h1m1 0h5m1 0h1m1 0h2m1 0h3m1 0h2m1 0h1m1 0h2M4 21.5h1m1 0h1m2 0h2m1 0h1m1 0h4m1 0h7m2 0h1m1 0h1m1 0h1m2 0h1m2 0h1M2 22.5h1m5 0h1m1 0h1m3 0h5m1 0h2m2 0h1m1 0h2m1 0h1m1 0h2m1 0h2M3 23.5h1m1 0h1m1 0h1m1 0h2m2 0h4m1 0h1m2 0h6m3 0h2m3 0h1m1 0h2M2 24.5h1m1 0h1m1 0h6m3 0h2m1 0h1m1 0h1m1 0h1m4 0h3m1 0h5m1 0h1M2 25.5h1m2 0h1m4 0h3m11 0h1m2 0h1m2 0h2m1 0h2m2 0h1M5 26.5h1m2 0h1m1 0h1m1 0h1m1 0h2m1 0h1m2 0h4m1 0h1m1 0h2m1 0h3m3 0h1m1 0h1M2 27.5h1m2 0h3m1 0h4m2 0h4m4 0h1m1 0h3m2 0h1m1 0h2m1 0h2M2 28.5h1m3 0h1m1 0h1m2 0h1m8 0h1m1 0h2m2 0h5m1 0h1m1 0h5M2 29.5h1m2 0h2m2 0h6m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m4 0h1m1 0h2m2 0h1m1 0h1M2 30.5h1m1 0h3m1 0h1m2 0h3m2 0h1m3 0h1m3 0h1m1 0h10m2 0h1M10 31.5h2m5 0h3m1 0h5m3 0h2m3 0h2m2 0h1M2 32.5h7m2 0h1m2 0h2m1 0h1m1 0h1m2 0h2m3 0h2m1 0h1m1 0h1m1 0h1m1 0h3M2 33.5h1m5 0h1m1 0h3m1 0h1m1 0h2m1 0h5m1 0h1m2 0h3m3 0h2m1 0h1M2 34.5h1m1 0h3m1 0h1m1 0h2m1 0h1m2 0h3m2 0h1m1 0h1m1 0h1m2 0h7m1 0h3M2 35.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m1 0h2m1 0h2m1 0h1m4 0h3m1 0h3M2 36.5h1m1 0h3m1 0h1m1 0h4m1 0h1m1 0h2m1 0h2m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m3 0h2m1 0h1M2 37.5h1m5 0h1m2 0h1m1 0h1m3 0h1m3 0h3m4 0h1m3 0h1m1 0h1m1 0h1m1 0h1M2 38.5h7m1 0h4m1 0h3m3 0h1m4 0h3m1 0h2m2 0h1m1 0h3\"/></svg>";

  var COPY = {
    tc: {
      waBtn: '💬 WhatsApp 轉發家長群',
      waMsg: function (unitTitle, url) {
        return '搵到套香港三孩爸爸整嘅免費小學數學 A4 工作紙（' + unitTitle + '），免註冊無廣告，一鍵隨機換新題，仲附第 2 頁分步詳解同英小英文版！直接印出嚟即做得：\n' + url;
      },
      p1Title: '📱 做完想針對弱項再練？掃碼免費下載 Sobo Math（iOS 5.0★・無廣告）',
      p1Sub: '同單元互動「先列式・再作答」＋ 廣東話／普通話／英語讀題 ＋ 2 段不洩底提示｜免費 41 單元庫：sobomath.github.io/worksheets',
      p1Badge: '掃碼免費練',
      p2Head: '👨‍👧‍👧 家長核對答案後發現小朋友卡關？兩個香港三孩爸爸製作嘅無廣告 App 幫到手：',
      p2SoboTitle: 'Sobo Math｜小四至小六數學（5.0★）',
      p2SoboSub: '掃碼即練本單元「先列式・再作答」拆步引導，支援中／英文版（英小適用），弱項一鍵印補底紙。',
      p2CnTitle: '小學中文大冒險｜呈分試 AI 紅筆批改',
      p2CnSub: '作文夾雜廣東話口語難改？拍照 1 分鐘按香港呈分試標準逐句批改（附首次免費試改）。',
      p2ScanSobo: '掃碼下載數學',
      p2ScanCn: '掃碼試改作文',
      p2Viral: '🇭🇰 免費開放香港家庭使用・歡迎影印或轉發給同班 WhatsApp 家長群｜全部 41 單元：sobomath.github.io/worksheets',
      crossBadge: '呈分試雙引擎・同場加映',
      crossTitle: '✍️ 除咗數學，仔女呈分試中文作文夾雜口語、放工攰到唔知點改？',
      crossDesc: '試用同工作室製作嘅《小學中文大冒險》AI 紅筆導師 2.0：影相 1 分鐘按香港呈分試標準圈出病句錯字，附首次免費試改！',
      crossBtnCn: '免費下載《小學中文大冒險》→',
      crossBtnHub: '查看全部 4 款分齡 App'
    },
    sc: {
      waBtn: '💬 WhatsApp 转发家长群',
      waMsg: function (unitTitle, url) {
        return '找到一套香港三孩爸爸做的免费小学数学 A4 工作纸（' + unitTitle + '），免注册无广告，一键随机换新题，还附第 2 页分步详解与英文版！直接打印即可练习：\n' + url;
      },
      p1Title: '📱 做完想针对弱项再练？扫码免费下载 Sobo Math（iOS 5.0★・无广告）',
      p1Sub: '同单元互动「先列式・再作答」＋ 粤／普／英读题 ＋ 2 段不泄底提示｜免费 41 单元库：sobomath.github.io/worksheets',
      p1Badge: '扫码免费练',
      p2Head: '👨‍👧‍👧 家长核对答案后发现孩子卡关？两款香港爸爸制作的无广告 App 帮到手：',
      p2SoboTitle: 'Sobo Math｜小四至小六数学（5.0★）',
      p2SoboSub: '扫码即练本单元「先列式・再作答」拆步引导，支持中／英文切换，弱项一键打印补底纸。',
      p2CnTitle: '小学中文大冒险｜呈分试 AI 红笔批改',
      p2CnSub: '作文夹杂口语难改？拍照 1 分钟按香港呈分试标准逐句批改（含首次免费试改）。',
      p2ScanSobo: '扫码下载数学',
      p2ScanCn: '扫码试改作文',
      p2Viral: '🇭🇰 免费开放家庭使用・欢迎复印或转发给同班家长群｜全部 41 单元：sobomath.github.io/worksheets',
      crossBadge: '呈分试双引擎・同场加映',
      crossTitle: '✍️ 除了数学，孩子呈分试中文作文夹杂口语、下班太累不知怎么改？',
      crossDesc: '试试同工作室开发的《小学中文大冒险》AI 红笔导师 2.0：拍照 1 分钟按香港呈分试标准逐句批改，含首次免费试改！',
      crossBtnCn: '免费下载《小学中文大冒险》→',
      crossBtnHub: '查看全部 4 款分龄 App'
    },
    en: {
      waBtn: '💬 Share to WhatsApp Parents',
      waMsg: function (unitTitle, url) {
        return 'Sharing a 100% free HK Primary Math A4 worksheet (' + unitTitle + ') — no login, zero ads, fresh dynamic sets with Page 2 step-by-step solutions & English/Chinese toggle:\n' + url;
      },
      p1Title: '📱 Stuck on a question? Scan for Sobo Math (iOS 5.0★ · Ad-Free)',
      p1Sub: 'Interactive equation-first practice + Cantonese/Mandarin/English read-aloud + 2-tier hints | Free 41-unit bank: sobomath.github.io/worksheets',
      p1Badge: 'SCAN FREE',
      p2Head: '👨‍👧‍👧 Marking answers and spotted weak areas? Two ad-free HK apps by a Dad of 3:',
      p2SoboTitle: 'Sobo Math · HK P4–P6 Math (5.0★)',
      p2SoboSub: 'Guided equation-first practice in English & Chinese + 1-tap weak-spot review sheets.',
      p2CnTitle: 'Primary Chinese Adventure · AI Essay Coach',
      p2CnSub: 'Snap a photo of HK SSPA Chinese essays for instant line-by-line red-pen feedback (free trial).',
      p2ScanSobo: 'GET MATH APP',
      p2ScanCn: 'TRY ESSAY AI',
      p2Viral: '🇭🇰 Free for Hong Kong families · Feel free to photocopy or forward to class WhatsApp groups | sobomath.github.io/worksheets',
      crossBadge: 'COMPANION P4–P6 APP',
      crossTitle: '✍️ Also preparing for HK SSPA Chinese writing? Try our AI Red-Pen Tutor',
      crossDesc: 'Primary Chinese Adventure 2.0 marks handwritten essays line-by-line against HK EDB standards in 60 seconds (includes 1 free photo trial).',
      crossBtnCn: 'Get Chinese Essay App →',
      crossBtnHub: 'Explore All 4 Studio Apps'
    }
  };

  function getLang() {
    var active = document.querySelector('.lang-seg button.active');
    var l = active ? active.getAttribute('data-lang') : 'tc';
    return COPY[l] ? l : 'tc';
  }

  function injectStyles() {
    if (document.getElementById('wsGrowthPackCSS')) return;
    var css = `
      /* High-visibility WhatsApp Share Button in Toolbar */
      .btn-ws-wa {
        background: #1ea855 !important;
        color: #ffffff !important;
        border: 1.5px solid #168642 !important;
        box-shadow: 0 3px 10px rgba(30, 168, 85, .22);
      }
      .btn-ws-wa:hover { background: #178d46 !important; }

      /* Upgraded Page 1 Print QR Footer — High Contrast & Scannable on B&W Printers */
      .print-qr-footer {
        margin-top: 16px;
        padding: 11px 13px !important;
        border: 1.5px solid #143a57 !important;
        border-radius: 10px;
        background: #f8fbfe;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        page-break-inside: avoid;
        break-inside: avoid;
      }
      .print-qr-box {
        width: 74px !important;
        height: 74px !important;
        padding: 3px !important;
        border: 1.5px solid #000 !important;
        border-radius: 6px;
        background: #fff !important;
        flex-shrink: 0;
      }
      .print-qr-unit {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }
      .print-qr-cap {
        font-size: 0.66rem;
        font-weight: 900;
        color: #000;
        letter-spacing: .02em;
        white-space: nowrap;
      }

      /* NEW Page 2 Parent Answer-Sheet Dual-App QR Footer */
      .ans-growth-footer {
        margin-top: 18px;
        padding: 12px 14px;
        border: 1.8px solid #102b44;
        border-radius: 10px;
        background: #ffffff;
        page-break-inside: avoid;
        break-inside: avoid;
      }
      .ans-growth-head {
        font-size: 0.82rem;
        font-weight: 900;
        color: #102b44;
        margin-bottom: 10px;
        padding-bottom: 6px;
        border-bottom: 1px dashed #b9cde0;
      }
      .ans-growth-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .ans-qr-card {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 9px;
        border: 1px solid #cbdbe9;
        border-radius: 8px;
        background: #f9fcff;
      }
      .ans-qr-svg-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        flex-shrink: 0;
      }
      .ans-qr-svg {
        width: 72px;
        height: 72px;
        border: 1.5px solid #000;
        border-radius: 5px;
        background: #fff;
        padding: 2px;
      }
      .ans-qr-svg svg { width: 100%; height: 100%; display: block; }
      .ans-qr-lbl {
        font-size: 0.63rem;
        font-weight: 900;
        color: #000;
        white-space: nowrap;
      }
      .ans-qr-copy b {
        display: block;
        font-size: 0.78rem;
        font-weight: 900;
        color: #0f2840;
        margin-bottom: 2px;
        line-height: 1.3;
      }
      .ans-qr-copy span {
        display: block;
        font-size: 0.7rem;
        color: #2f4356;
        line-height: 1.4;
      }
      .ans-growth-viral {
        margin-top: 9px;
        padding-top: 7px;
        border-top: 1px solid #e2ecf5;
        font-size: 0.72rem;
        font-weight: 700;
        color: #143a57;
        text-align: center;
      }

      /* Web Companion Cross-Sell Card (No-Print) */
      .ws-cross-card {
        margin-top: 14px;
        background: linear-gradient(135deg, #f0faf4 0%, #eef6fd 100%);
        border: 1.5px solid #a8d9be;
        border-radius: 16px;
        padding: 16px 20px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
      }
      .ws-cross-badge {
        display: inline-block;
        background: #157347;
        color: #fff;
        font-size: 0.7rem;
        font-weight: 900;
        padding: 2px 8px;
        border-radius: 999px;
        margin-bottom: 5px;
      }
      .ws-cross-card h3 {
        font-size: 0.98rem;
        font-weight: 900;
        color: #102b44;
        margin-bottom: 4px;
      }
      .ws-cross-card p {
        font-size: 0.84rem;
        color: #365066;
        max-width: 540px;
      }
      .ws-cross-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .ws-cross-btn-main {
        background: #157347;
        color: #fff !important;
        text-decoration: none;
        font-weight: 900;
        font-size: 0.84rem;
        padding: 10px 14px;
        border-radius: 11px;
        display: inline-flex;
        align-items: center;
      }
      .ws-cross-btn-sub {
        background: #fff;
        color: #102b44 !important;
        border: 1.5px solid #bdd4e8;
        text-decoration: none;
        font-weight: 800;
        font-size: 0.84rem;
        padding: 10px 14px;
        border-radius: 11px;
        display: inline-flex;
        align-items: center;
      }

      @media (max-width: 640px) {
        .ans-growth-grid { grid-template-columns: 1fr; }
      }
      @media print {
        .print-qr-footer {
          background: #fff !important;
          border: 1.5px solid #000 !important;
          padding: 8px 10px !important;
          margin-top: 10px !important;
        }
        .print-qr-text, .print-qr-text b { color: #000 !important; }
        .print-qr-box { width: 70px !important; height: 70px !important; }
        .ans-growth-footer {
          border: 1.5px solid #000 !important;
          background: #fff !important;
          padding: 9px 11px !important;
          margin-top: 12px !important;
        }
        .ans-growth-head, .ans-qr-copy b, .ans-qr-copy span, .ans-growth-viral {
          color: #000 !important;
        }
        .ans-qr-card {
          background: #fff !important;
          border: 1px solid #444 !important;
        }
        .ans-growth-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        .ans-qr-svg { width: 68px !important; height: 68px !important; }
        .ws-cross-card { display: none !important; }
      }
    `;
    var style = document.createElement('style');
    style.id = 'wsGrowthPackCSS';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function upgradePage1Footer(T) {
    var footer = document.querySelector('.print-qr-footer');
    if (!footer) return;
    var qrTitle = document.getElementById('qrTitle');
    var qrSub = document.getElementById('qrSub');
    if (qrTitle) qrTitle.textContent = T.p1Title;
    if (qrSub) qrSub.textContent = T.p1Sub;

    var box = footer.querySelector('.print-qr-box');
    if (box && !footer.querySelector('.print-qr-unit')) {
      var unit = document.createElement('div');
      unit.className = 'print-qr-unit';
      box.innerHTML = QR_SOBO_P1;
      var cap = document.createElement('span');
      cap.className = 'print-qr-cap';
      cap.id = 'wsP1QrCap';
      cap.textContent = T.p1Badge;
      box.parentNode.insertBefore(unit, box);
      unit.appendChild(box);
      unit.appendChild(cap);
    } else {
      var capEl = document.getElementById('wsP1QrCap');
      if (capEl) capEl.textContent = T.p1Badge;
    }
  }

  function ensurePage2AnswerFooter(T) {
    var ansBox = document.querySelector('.ans-box');
    if (!ansBox) return;
    var existing = document.getElementById('ansGrowthFooter');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'ansGrowthFooter';
      existing.className = 'ans-growth-footer';
      existing.innerHTML =
        '<div class="ans-growth-head" id="agfHead"></div>' +
        '<div class="ans-growth-grid">' +
          '<div class="ans-qr-card">' +
            '<div class="ans-qr-svg-wrap">' +
              '<div class="ans-qr-svg">' + QR_SOBO_P2 + '</div>' +
              '<span class="ans-qr-lbl" id="agfScanSobo"></span>' +
            '</div>' +
            '<div class="ans-qr-copy">' +
              '<b id="agfSoboT"></b>' +
              '<span id="agfSoboS"></span>' +
            '</div>' +
          '</div>' +
          '<div class="ans-qr-card">' +
            '<div class="ans-qr-svg-wrap">' +
              '<div class="ans-qr-svg">' + QR_CN_P2 + '</div>' +
              '<span class="ans-qr-lbl" id="agfScanCn"></span>' +
            '</div>' +
            '<div class="ans-qr-copy">' +
              '<b id="agfCnT"></b>' +
              '<span id="agfCnS"></span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ans-growth-viral" id="agfViral"></div>';
      ansBox.appendChild(existing);
    }
    document.getElementById('agfHead').textContent = T.p2Head;
    document.getElementById('agfSoboT').textContent = T.p2SoboTitle;
    document.getElementById('agfSoboS').textContent = T.p2SoboSub;
    document.getElementById('agfCnT').textContent = T.p2CnTitle;
    document.getElementById('agfCnS').textContent = T.p2CnSub;
    document.getElementById('agfScanSobo').textContent = T.p2ScanSobo;
    document.getElementById('agfScanCn').textContent = T.p2ScanCn;
    document.getElementById('agfViral').textContent = T.p2Viral;
  }

  function ensureWhatsAppButton(T) {
    var toolbar = document.querySelector('.toolbar');
    if (!toolbar) return;
    var btn = document.getElementById('btnShareWhatsApp');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnShareWhatsApp';
      btn.className = 'btn btn-ws-wa';
      btn.onclick = function () {
        var curT = COPY[getLang()] || COPY.tc;
        var titleEl = document.getElementById('sheetTitle') || document.getElementById('heroTitle');
        var rawTitle = titleEl ? titleEl.textContent.replace(/^Sobo Math[^｜|]*[｜|]\s*/, '').trim() : document.title;
        var shareUrl;
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('utm_source', 'whatsapp');
          u.searchParams.set('utm_medium', 'ws_share');
          shareUrl = u.toString();
        } catch (e) {
          shareUrl = window.location.href;
        }
        window.open('https://wa.me/?text=' + encodeURIComponent(curT.waMsg(rawTitle, shareUrl)), '_blank', 'noopener');
      };
      var printBtn = document.getElementById('btnPrint');
      if (printBtn && printBtn.nextSibling) {
        toolbar.insertBefore(btn, printBtn.nextSibling);
      } else {
        toolbar.appendChild(btn);
      }
    }
    btn.textContent = T.waBtn;
  }

  function ensureWebCrossSell(T) {
    var appCta = document.querySelector('.app-cta');
    if (!appCta) return;
    var card = document.getElementById('wsCrossSellCard');
    if (!card) {
      card = document.createElement('section');
      card.id = 'wsCrossSellCard';
      card.className = 'ws-cross-card no-print';
      card.innerHTML =
        '<div>' +
          '<span class="ws-cross-badge" id="wscBadge"></span>' +
          '<h3 id="wscTitle"></h3>' +
          '<p id="wscDesc"></p>' +
        '</div>' +
        '<div class="ws-cross-actions">' +
          '<a class="ws-cross-btn-main" id="wscBtnCn" href="https://apps.apple.com/hk/app/id6761062579?pt=128690758&ct=ws_web_cross_cn&mt=8" target="_blank" rel="noopener"></a>' +
          '<a class="ws-cross-btn-sub" id="wscBtnHub" href="' + STUDIO_HUB_URL + '" target="_blank" rel="noopener"></a>' +
        '</div>';
      appCta.parentNode.insertBefore(card, appCta.nextSibling);
    }
    document.getElementById('wscBadge').textContent = T.crossBadge;
    document.getElementById('wscTitle').textContent = T.crossTitle;
    document.getElementById('wscDesc').textContent = T.crossDesc;
    document.getElementById('wscBtnCn').textContent = T.crossBtnCn;
    document.getElementById('wscBtnHub').textContent = T.crossBtnHub;
  }

  function syncAll() {
    var T = COPY[getLang()] || COPY.tc;
    upgradePage1Footer(T);
    ensurePage2AnswerFooter(T);
    ensureWhatsAppButton(T);
    ensureWebCrossSell(T);
  }

  function init() {
    injectStyles();
    syncAll();
    // Re-sync whenever parent clicks 繁 / 简 / EN toggle (native unit script rewrites qrTitle/qrSub)
    document.querySelectorAll('.lang-seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        setTimeout(syncAll, 20);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
