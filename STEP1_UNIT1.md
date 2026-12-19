# Step 1 — Unit 1 樣板（CURSOR_HANDOFF §7）

> **目前 Unit 1 題庫 SSOT**：`MathGames/WebContent/data/questions/unit_01.json`
> **版本**：黃金樣板 v191，146 題；舊 `install_bundle` 只保留作歷史匯入工具，不是發布 SSOT。

---

## 1. 確認殼可以 Build & Run

| 檢查 | 狀態 |
|------|------|
| `MathGames.xcodeproj` 存在 | ✅ |
| Debug Bundle ID `com.kwokwaiyeung.mathgames.dev` | ✅ |
| WKWebView 載入 `WebContent/index.html` | ✅ |
| `scripts/preflight.sh` 通過 | ✅ |

**Mac 終端機（一次過）：**

```bash
cd ~/math-games-ios
bash scripts/preflight.sh
open MathGames.xcodeproj
```

**Xcode：** Clean Build Folder → Delete Simulator App → Run

**預期：** 主頁載入、41 單元地圖、寵物 sidebar、⚡ 能量顯示

---

## 2. Unit 1 樣板頁面

| 檔案 | Handoff 要求 | 狀態 |
|------|-------------|------|
| `unit1/index.html` | 6 關進度、診斷、概念／圖解入口 | ✅ |
| `unit1/concept.html` | CPA、迷思與兩個迷你互動 | ✅ |
| `unit1/visual.html` | 直式主線、陣列橋樑、估算互動 | ✅ |
| `unit1/practice.html` | 題目練習 | ✅ |
| `unit1/quiz.html` | 相容入口，轉往 Day 6 綜合挑戰 | ✅ |
| `unit1/day1.html` … `day6.html` | 每日練習 | ✅ |

**測試路徑：**

```
index.html → Unit 1 → Day 1 → 完成 6 題 → 返回地圖（星級/進度更新）
```

---

## 3. Quiz Engine 基本版

| 功能 | 檔案 | 狀態 |
|------|------|------|
| 題目 render（MC + input） | `engine/quiz-engine.js` | ✅ |
| 答案驗證 + accept 別名 | 同上 | ✅ |
| 計分 + passScore | 同上 | ✅ |
| 整合 pet / sfx / reward | 同上 | ✅ |

---

## 4. Numpad（on-screen 數字鍵）

| 功能 | 檔案 | 狀態 |
|------|------|------|
| Touch ≥ 44px | `visuals/numpad.js` | ✅ |
| attach / show / hide | 同上 | ✅ |
| QuizEngine input 題自動掛載 | `quiz-engine.js` | ✅ |

---

## 5. Unit 1 黃金樣板現況

| 階段 | 內容 | 狀態 |
|------|------|------|
| **內容** | 146 題、真實 misconception traps、完整 TC／SC | ✅ 自動化驗證 |
| **教學** | 6 關直式主線、估算、綜合應用 | ✅ 自動化驗證 |
| **互動** | vertical guide、重試／重教、到期複習注入 | ✅ 程式與 smoke |
| **裝置** | iPhone／iPad、VoiceOver、TTS、kill/resume | ⏳ 仍需 Owner 實機 QA |

> 不應以舊 bundle 題數取代目前已審核的 Unit 1 題庫。任何重新匯入都必須先在獨立分支執行 dry-run，並重新通過 Unit 1 黃金閘。

---

## 6. 歷史 install_bundle 工具（非一般發布步驟）

在 Mac 上執行（先 `--scan` 看實際結構）：

```bash
cd ~/math-games-ios
git pull origin cursor/integrate-math-app-b270
python3 scripts/import_install_bundle.py --scan
python3 scripts/import_install_bundle.py --dry-run
python3 scripts/import_install_bundle.py
bash scripts/preflight.sh
```

預期 bundle 結構（Flask install_bundle）：

```
~/Downloads/install_bundle/
  questionbank/4N1.json    ← curriculum 代碼（非 unit_01.json）
  questionbank/4N2.json
  static/fraction_pizza_teaching.js
  curriculum/ks2_math_curriculum_v2.json
```

腳本會按 `curriculum.json` 把 `4N1` → `unit_01.json`；缺檔單元會用 alias（如 `4M3`→`4S1`）或合併（`6E1` 呈分試）。

---

## 7. Owner QA Checklist（Unit 1）

- [ ] iPhone Simulator：Day 1 選擇題可點、input 題 numpad 彈出
- [ ] iPad Simulator：tap target 夠大、layout 正常
- [ ] 繁 / 简 切換正常（`data-zh` / `data-sc`）
- [ ] 完成 Day 1 後分數寫入、返回 unit1/index 顯示星級
- [ ] 能量：開始 Day 扣 5 點；⚡ 測試 → 無限能量
- [ ] TTS 朗讀（如有語音包）

全部打勾後，記錄裝置、OS、三次效能中位數及失敗證據；不要把未完成項目標示為外部教師或學校認可。
