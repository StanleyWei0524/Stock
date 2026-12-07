# 贏家控盤轉折（GitHub Pages 發佈包）

台美股市場監控、3-6 乖離轉折、日／週／月 10 項星號訊號與嵌入式 K 線技術分析儀表板。

## 檔案結構

- `index.html`：主網頁（現代儀表板風格，單檔完整前端邏輯）
- `firebase-config.js`：Firebase 登入與雲端自選設定（預設空白＝本機儲存模式）
- `data/market.json`：由 GitHub Actions 定期更新的市場快取資料
- `.github/workflows/update-market.yml` 與 `scripts/update_market.mjs`：每日排程自動抓取 Yahoo Finance 資料
- `worker.js`：選用的 Cloudflare Workers CORS 代理程式碼
- `.nojekyll`：避免 GitHub Pages 略過特定靜態檔案

## GitHub Pages 快速部署步驟

1. 在 GitHub 建立一個新的 Repository（公開或私有皆可）。
2. 將本發佈包解壓縮後的**所有檔案**上傳至 Repository 根目錄並 Commit。
3. 前往 Repository 的 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main`（資料夾選 `/ (root)`）後按下 **Save**。
4. （選用）若要啟用自動更新 `data/market.json`：
   - 前往 **Settings → Actions → General → Workflow permissions**，勾選 **Read and write permissions** 並儲存。
   - 至 **Actions** 分頁選擇 `Update Market Data`，點選 **Run workflow** 立即執行一次即可產生最新資料。
5. 等待約 1 分鐘後，即可透過 `https://<你的帳號>.github.io/<Repository名稱>/` 開啟網頁。

## 選用進階設定

- **自訂代理（加速與防 CORS 阻擋）**：將 `worker.js` 部署至 Cloudflare Workers 後，於網頁下方「資料連線設定」貼上 `https://<你的worker網址>/?url={url}`。
- **啟用帳號登入與雲端同步**：於 `firebase-config.js` 填入 Firebase 專案金鑰即可自動切換為帳號登入模式。
