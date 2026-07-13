# 006208 成分股週趨勢儀表板

006208（富邦台50）成分股的週漲跌趨勢儀表板，依使用者自訂的 8 大類股分類（半導體／AI電子製造／電子零組件網通／金融／航運／傳產／電信／其他）追蹤每週表現，並附上每檔成分股的簡評。

紅色＝上漲、綠色＝下跌（依台股慣例，與美股相反）。支援淺色／深色模式（跟隨系統設定，也可用右上角按鈕手動切換）。

## 快速開始

```bash
npm install
npm run dev       # 開發模式，預設 http://localhost:5173
npm run build      # 產出靜態檔案到 dist/
npm run preview    # 預覽 build 後的結果
```

`npm run build` 產出的 `dist/` 資料夾是純靜態檔案，可直接部署到 GitHub Pages、Vercel、Netlify 或任何靜態主機。

## 專案結構

```
.
├── index.html                 # 頁面骨架，掛載點與靜態文字節點
├── package.json
├── vite.config.js             # Vite 設定（base: "./"，方便部署到任意路徑）
├── public/
│   └── favicon.svg            # 瀏覽器分頁圖示
├── assets/
│   └── data/
│       └── 2026-07-06_to_2026-07-09.json   # 當週資料快照（唯一資料來源）
├── src/
│   ├── main.js                 # 進入點：讀資料 → 呼叫各元件渲染
│   ├── data/
│   │   └── index.js            # 匯入目前使用中的週資料 JSON
│   ├── components/
│   │   ├── headline.js         # 本週最強／最弱分類卡片
│   │   ├── divergingBarChart.js  # 8 大分類漲跌幅發散長條圖
│   │   ├── sectorDetail.js     # 各分類可展開的成分股明細表
│   │   └── themeToggle.js      # 深色／淺色模式切換
│   └── styles/
│       └── theme.css           # 設計 token（CSS 變數）與版面樣式
├── 006208_類股表現_週報_2026-07-06_至_2026-07-09.md   # 完整文字週報（53檔個股逐檔分析）
└── LICENSE
```

## 資料模型

所有畫面內容都由 `assets/data/*.json` 驅動，沒有任何資料寫死在元件裡。單一週的資料檔結構：

```jsonc
{
  "meta": { "title": "...", "dateRangeLabel": "...", "scaleMax": 12, /* ... */ },
  "headline": {
    "strong": { "tag": "上週最強", "name": "四、金融", "value": 2.66, "blurb": "..." },
    "weak":   { "tag": "上週最弱", "name": "三、電子零組件/網通", "value": -11.00, "blurb": "..." }
  },
  "sectors": [
    { "name": "四、金融", "avg": 2.66, "stocks": [
      ["富邦金", "2881", 124.50, 3.50, 2.89]   // [名稱, 代號, 收盤價, 漲跌, 漲跌%]
    ]}
  ]
}
```

## 如何更新成新一週的資料

1. 在 `assets/data/` 新增一份以日期區間命名的 JSON（例如 `2026-07-13_to_2026-07-17.json`），格式同上。
2. 修改 `src/data/index.js` 的 import 路徑，指向新的檔案。
3. `npm run build` 重新產出。

資料本身來自台灣證券交易所（TWSE）與證券櫃買中心（TPEx）盤後資料，個股漲跌原因另經新聞查證；完整方法論與逐檔分析請見隨附的週報 Markdown 檔。

> 這份儀表板原本是每週五台灣時間下午 2 點自動更新的排程任務所產出（透過 Claude 的 scheduled task 機制），此匯出版本是該次執行結果的靜態快照，用於獨立部署或存放到 GitHub。若要延續自動更新，需自行接上排程或 CI 觸發 `npm run build` 並部署。

## 技術棧

純 Vanilla JS + Vite，無框架依賴。之所以不用 React/Vue，是因為畫面邏輯單純（渲染幾張表與一個長條圖），選擇最輕量的方案即可。
