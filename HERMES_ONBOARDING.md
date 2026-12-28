# Hermes 本機接手 MathGames — 逐步指南

> 適用：Mac「Hermes」+ LM Studio（Qwen）+ Cursor + Xcode  
> 最新分支：`cursor/edb-curriculum-41-b270`

---

## Step 0 — 確認你已裝好

- [ ] LM Studio（已下載 Qwen 模型）
- [ ] Cursor
- [ ] Xcode（iOS 開發）
- [ ] Homebrew + git + python3 + node

---

## Step 1 — Clone / 更新 repo

**首次：**
```bash
cd ~
git clone https://github.com/sisiyeung1126-max/math-games-ios.git
cd math-games-ios
git checkout cursor/edb-curriculum-41-b270
```

**已有 repo：**
```bash
cd ~/math-games-ios
git fetch origin
git checkout cursor/edb-curriculum-41-b270
git pull origin cursor/edb-curriculum-41-b270
```

---

## Step 2 — 跑 Hermes 自動設定

```bash
cd ~/math-games-ios
bash scripts/hermes_setup.sh
```

會自動：
1. 確認 git 分支
2. 跑 `preflight` + 生成器測試 + render smoke + QA 報告
3. 生成 `.hermes/app_context.txt`（俾 Qwen 讀嘅 App 摘要）

---

## Step 3 — 開 LM Studio + 載入 Qwen

1. 開 **LM Studio**
2. **Chat** → 揀 Qwen 模型 → **Load**
3. **Developer**（`</>`）→ **Start Server**（預設 `http://localhost:1234`）
4. Terminal 驗證：

```bash
curl http://localhost:1234/v1/models
```

再跑一次 setup（會記低 model id）：

```bash
cd ~/math-games-ios
bash scripts/hermes_setup.sh
```

---

## Step 4 — 令 Qwen「讀懂」個 App

```bash
cd ~/math-games-ios
bash scripts/hermes_lmstudio_audit.sh context
```

Qwen 會根據 `.hermes/app_context.txt` 講架構 + 優先工作。

其他審核指令：

```bash
bash scripts/hermes_lmstudio_audit.sh overview
bash scripts/hermes_lmstudio_audit.sh unit 6N1
bash scripts/hermes_lmstudio_audit.sh qa
```

---

## Step 5 — Cursor 接手改 code

```bash
cd ~/math-games-ios
cursor .
```

**LM Studio 接 Cursor（可選）：**
- Base URL：`http://localhost:1234/v1`
- API Key：`lm-studio`
- Model：`.hermes/lmstudio_model_id.txt` 入面嘅 id

**Agent 開場 prompt：**
```
讀 CURSOR_HANDOFF.md §12-13、docs/HERMES_ONBOARDING.md、docs/QUESTION_WRITING_STANDARD.md。
分支 cursor/edb-curriculum-41-b270，TestFlight 已上。
優先：crash > 答唔到 > 教學錯 > UI。
改 lesson_specs.json 後 bump generate_units.py 的 V 再 regenerate。
改完必跑 bash scripts/hermes_setup.sh。
```

---

## Step 6 — Xcode 真機測試

```bash
open ~/math-games-ios/MathGames.xcodeproj
```

1. Scheme：**MathGames**
2. **Clean Build Folder**（⇧⌘K）
3. 揀 iPhone 真機 → **Run**（⌘R）

Debug 版主頁右下角有 **QA Gallery**、**診斷**（Release 會隱藏）。

---

## Step 7 — 日常改動流程

| 改咩 | 檔案 |
|------|------|
| 關卡內容 | `MathGames/WebContent/data/lesson_specs.json` |
| 生成器 | `MathGames/WebContent/engine/compute-questions.js` |
| 直式教學 | `MathGames/WebContent/visuals/vertical-math.js` |
| 主頁 UI | `MathGames/WebContent/index.html` |
| iOS bridge | `MathGames/ViewController.swift` |

改完：
```bash
cd ~/math-games-ios
python3 scripts/generate_units.py
bash scripts/hermes_setup.sh
git add -A
git commit -m "fix(6N1): ..."
git push -u origin cursor/edb-curriculum-41-b270
```

TestFlight：Xcode → Archive → Upload。

---

## 必讀文件（按順序）

1. `CURSOR_HANDOFF.md` §12–13
2. `docs/QUESTION_WRITING_STANDARD.md`
3. `MathGames/WebContent/data/lesson_specs.json`（`_README` 欄）

---

## 常見問題

**LM Studio 連唔到**
→ Developer tab 確認 Start Server 已開

**`git pull` 話 not a git repo**
→ 先 `cd ~/math-games-ios`

**改咗 JS 但 app 冇變**
→ Xcode Clean + 刪 app + Run（WebContent 係 folder reference）
