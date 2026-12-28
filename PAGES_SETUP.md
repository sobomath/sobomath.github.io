# 私隱／支援 URL 404 排解

> **ASC 所需 URL**（不變）  
> - https://sisiyeung1126-max.github.io/math-games-ios/privacy.html  
> - https://sisiyeung1126-max.github.io/math-games-ios/support.html

---

## 為什麼 404？

| 檢查項 | 現狀 |
|--------|------|
| `math-games-ios` repo | **Private** |
| `has_pages` | **false** |
| `gh-pages` 分支 | ✅ 已有 `privacy.html`（但 GitHub 未對外發佈） |

**GitHub Free + 私有 repo = 無法啟用 Project Pages 對外公開。**  
僅在 Settings 選 `gh-pages` 仍會 404，除非升級 Pro 或改為公開 repo。

---

## 推薦解法（5 分鐘 · 免費）

你已有**公開** repo：`sisiyeung1126-max.github.io`（`has_pages: true`）。  
把法律頁放到該 repo 的 **`math-games-ios/`** 子目錄，URL 與 ASC 完全一致。

### Mac 一鍵部署

```bash
cd ~/math-games-ios
git pull origin cursor/release-build17-b270   # 或 main
bash scripts/deploy_legal_user_pages.sh
```

腳本會 clone `~/sisiyeung1126-max.github.io`（若未有）、複製 `docs/*.html`、push。

### 手動步驟（等同腳本）

```bash
git clone https://github.com/sisiyeung1126-max/sisiyeung1126-max.github.io.git
cd sisiyeung1126-max.github.io
mkdir -p math-games-ios
cp ~/math-games-ios/docs/privacy.html math-games-ios/
cp ~/math-games-ios/docs/support.html math-games-ios/
cp ~/math-games-ios/docs/index.html math-games-ios/
touch math-games-ios/.nojekyll
git add math-games-ios
git commit -m "add math games legal pages"
git push origin main
```

### 驗證

```bash
bash scripts/verify_legal_urls.sh
# 或
curl -sI https://sisiyeung1126-max.github.io/math-games-ios/privacy.html | head -1
```

**若仍 404**：代表 `sisiyeung1126-max.github.io` 的 `main` 分支上**還沒有** `math-games-ios/` 資料夾（需用**你的** GitHub 帳號 `git push` 成功一次）。僅 `curl` 不會自動上傳。

推送失敗時：
```bash
gh auth login
gh auth setup-git
bash scripts/deploy_legal_user_pages.sh
```

或瀏覽器上傳：https://github.com/sisiyeung1126-max/sisiyeung1126-max.github.io/upload/main  
→ 建立資料夾 `math-games-ios` → 上傳 `docs/privacy.html`、`support.html`、`index.html`

---

## 替代方案

| 方案 | 做法 |
|------|------|
| **公開 math-games-ios** | Settings → Danger zone → Change visibility → Public，再 Pages → `gh-pages` / root |
| **GitHub Pro** | 保持私有 repo，啟用 Project Pages |
| **日後自動化** | 在 `math-games-ios` 設 `LEGAL_PAGES_PAT` secret，workflow 自動 push 到 user pages repo |

---

## 更新法律頁後

修改 `docs/privacy.html` 或 `docs/support.html` 後，再跑一次：

```bash
bash scripts/deploy_legal_user_pages.sh
```
