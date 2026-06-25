# 國立嘉義大學四校區真實比例俯視模型

這是一個介紹國立嘉義大學四校區的靜態互動網頁。頁面包含學校簡介、四校區比較、校區資訊，以及由 OpenStreetMap 公開資料產生的 SVG 俯視輪廓模型。

## 專案內容

- 首頁介紹國立嘉義大學校史與校區分工。
- 提供蘭潭、民雄、新民、林森四校區切換。
- 使用本機 SVG 檔案呈現各校區真實比例俯視模型。
- 可點擊模型中的建築物，查看建築名稱、類型、面積與用途說明。
- 頁面資料來源包含國立嘉義大學公開資訊與 OpenStreetMap contributors。

## 執行方式

本專案的模型使用 JavaScript `fetch()` 載入 SVG 檔案，因此不要直接雙擊 `index.html` 開啟。直接用 `file://` 開啟時，部分瀏覽器會因安全限制而阻擋 SVG 載入。

請使用 HTTP server 開啟。

### 方法一：使用 Node.js

```bash
node server.js
```

啟動後開啟：

```text
http://127.0.0.1:8000
```

### 方法二：使用 Python

```bash
python -m http.server 8000
```

啟動後開啟：

```text
http://127.0.0.1:8000
```

### 方法三：部署到 GitHub Pages

將專案上傳到 GitHub 後，可使用 GitHub Pages 部署。GitHub Pages 會透過 HTTP/HTTPS 提供網站，因此 SVG 模型可以正常載入。

## 主要檔案結構

```text
new-chat/
├── index.html
├── styles.css
├── script.js
├── server.js
├── models/
│   ├── lantan.svg
│   ├── minxiong.svg
│   ├── sinmin.svg
│   ├── linsen.svg
│   ├── manifest.json
│   ├── campus-audit.json
│   └── relation-building-audit.json
└── tools/
    ├── generate-models.js
    ├── audit-campus-buildings.js
    └── audit-relation-buildings.js
```

## 上交檔案建議

### 必須上交

以下檔案是網站正常顯示所需：

```text
index.html
styles.css
script.js
models/lantan.svg
models/minxiong.svg
models/sinmin.svg
models/linsen.svg
README.md
```

說明：

- `index.html`：網頁主結構。
- `styles.css`：頁面樣式。
- `script.js`：校區切換、SVG 載入、建築物互動邏輯。
- `models/*.svg`：四校區模型檔案，缺少會導致模型載入失敗。
- `README.md`：執行方式與專案說明。

### 建議一併上交

```text
server.js
models/manifest.json
```

說明：

- `server.js`：提供本機 HTTP server，方便老師或助教直接測試。
- `models/manifest.json`：記錄模型來源、產生時間、建築數量與資料授權資訊。網站目前不直接依賴它，但它能補充模型資料來源。

### 可不上交，除非老師要求原始資料處理流程

```text
tools/generate-models.js
tools/audit-campus-buildings.js
tools/audit-relation-buildings.js
models/campus-audit.json
models/relation-building-audit.json
```

說明：

- `tools/` 內檔案是模型產生與檢查用工具，不是網站執行必要檔案。
- `models/*audit.json` 是檢查結果紀錄，網站正常瀏覽不需要。
- 如果作業要求展示資料處理流程、資料來源驗證或生成過程，才建議一併上交。

### 不需要上交

```text
server.err.log
server.out.log
```

說明：

- 這兩個是伺服器執行記錄檔，目前內容為空。
- 它們不影響網站執行，也不應放進正式作業。

## 注意事項

- 本專案沒有使用 npm 套件，不需要 `npm install`。
- 若使用 Node.js 執行，直接執行 `node server.js` 即可。
- 若部署到 GitHub Pages，請確保 `models/` 資料夾與四個 SVG 檔案有一起上傳。
- 若模型區塊顯示「模型檔載入失敗」，通常代表網頁不是透過 HTTP server 開啟，或 `models/` 檔案路徑遺失。

## 資料來源

- 國立嘉義大學公開校區與學院資訊。
- OpenStreetMap contributors，ODbL 1.0。
- SVG 校區模型由 OpenStreetMap building、road、water、green 等公開地圖圖層整理產生。
