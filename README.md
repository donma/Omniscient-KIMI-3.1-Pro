# 全職設計視角 · Omniscient KIMI 3.1 Pro

> 24 套完整網站樣板 · 每套 12 頁 · 共 **288 個 HTML 頁面**
> 深色底 12 套 / 淺色底 12 套

一套可直接交付客戶的靜態網站樣板庫。不是下載一個首頁，而是下載**一整套可交付的網站**：
品牌故事、服務列表、單項詳情、作品牆、評論、FAQ、預約、流程、文章、聯絡，
全部寫好內容，全部可以用瀏覽器直接打開、用編輯器直接修改。

**全程使用 KIMI K3.1 Pro 完成。**

---

## 目錄

1. [專案定位](#1-專案定位)
2. [使用模型](#2-使用模型)
3. [快速開始](#3-快速開始)
4. [目錄結構](#4-目錄結構)
5. [24 套樣板清單](#5-24-套樣板清單)
6. [固定 12 頁結構](#6-固定-12-頁結構)
7. [設計規範](#7-設計規範)
8. [技術規範](#8-技術規範)
9. [資料層與同步](#9-資料層與同步)
10. [截圖規範](#10-截圖規範)
11. [圖片規範](#11-圖片規範)
12. [單套樣板的檔案說明](#12-單套樣板的檔案說明)
13. [如何修改](#13-如何修改)
14. [如何新增一套樣板](#14-如何新增一套樣板)
15. [ZIP 打包](#15-zip-打包)
16. [驗收清單](#16-驗收清單)
17. [已知限制](#17-已知限制)
18. [授權與免责](#18-授權與免責)

---

## 1. 專案定位

| 對象 | 用途 |
|---|---|
| 設計師 / 接案者 | 快速取得**可交付等級**的網站起點，不用從空白頁開始 |
| 業務 / 製作團隊 | 提案用的視覺樣本，24 種產業語言一次備齊 |
| 中小企業 | 需要「12 頁完整結構」而非單頁 Landing Page |
| AI 工作流 | 每套附 `prompt.md`，可作為產圖／產文的結構化模板 |

核心主張：**樣板不是換色，是換版型語言**。
24 套的 Hero、導覽、內容節奏、圖片策略、CTA、頁尾皆經過分配表控管，
任兩套之間的版型重複度 ≤ 20%。

---

## 2. 使用模型

| 角色 | 模型 |
|---|---|
| Main Generation Model | **kimi-k3.1-pro** |
| Review / Planning Model | **kimi-k3.1-pro** |
| 產出頁面數 | 288（24 × 12） |
| 產出日期 | 2026-03 |

> **全程使用 KIMI K3.1 Pro 完成。**
> 本專案為 AI-assisted static website template gallery。
> 正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。

---

## 3. 快速開始

### 方式 A：直接開檔（最快）

雙擊根目錄 `index.html`。

### 方式 B：本機伺服器（建議）

```powershell
# 在專案根目錄執行，任選一種
python -m http.server 8080
# 或
npx serve .
```

開啟 `http://localhost:8080/`。

### 為什麼建議用伺服器

`file://` 下部分瀏覽器會阻擋 `fetch()` 讀取 `data/templates.json` 與 `.md`。
本專案已做了兩層保險：

- `assets/js/data.js` 把 24 筆資料同時掛到 `window.TEMPLATES_DATA`，畫廊在 `file://` 也能完整載入。
- `assets/js/prompts.js` 把 24 份 `prompt.md` 全文內嵌，所以 **Prompt 視窗在 `file://` 也能開**。

其餘功能（篩選、搜尋、Grid/List、詳情頁、手機抽屜）在 `file://` 下皆正常。

---

## 4. 目錄結構

```text
index.html                     主展示站（Specimen Archive）
template-detail.html           樣板詳情頁（?id=template-001）
README.md                      本文件
final.report.md                施工完成報告

assets/
  css/
    gallery.css                主展示站設計系統
    gallery-responsive.css     主展示站斷點
  js/
    data.js                    由 templates.json 同步產生（掛 window）
    prompts.js                 由 build_prompts.py 產生（內嵌 24 份 prompt）
    gallery.js                 篩選 / 搜尋 / 切換 / Prompt modal
    detail.js                  詳情頁渲染
  img/
    previews/                  24 張樣板首頁縮圖（template-001 … 024）
    og-cover.jpg               社群分享封面

data/
  templates.json               正式資料來源（24 筆）
  layout-assignment.json       24 套版型分配與差異理由
  build-guide.md               交件施工規範
  image-pool.md                已驗證的 Unsplash ID 池
  progress.md                  施工進度紀錄
  verify.py                    自動驗收腳本

_src/
  template-XXX-slug/           每套的手寫 page body（樣板原始碼）

templates/
  template-001-luxury-bar/
    index.html … contact.html  （12 頁）
    template.json
    tags.json
    prompt.md
    README.md
    assets/
      css/style.css
      css/responsive.css
      js/main.js
      img/preview.jpg
      img/image-sources.md
  … 其餘 23 套

downloads/
  .gitkeep                     ZIP 尚未打包，目錄先保留
```

---

## 5. 24 套樣板清單

| # | 樣板 | 產業 | 底色 | 版型語言 |
|---|---|---|---|---|
| 001 | Luxury Bar | 餐飲甜點 | 深 | 大圖沉浸式 Hero・酒單 Ledger |
| 002 | Cyber Security | 科技商務 | 深 | Dashboard / Data 信任型 |
| 003 | Fashion Boutique | 零售商品 | 淺 | Editorial Lookbook |
| 004 | Fitness Coach | 美容健康 | 深 | Split Trust・左側固定導覽 |
| 005 | Film Studio | 創意設計 | 深 | 作品牆・放映時刻 |
| 006 | AI SaaS | 科技商務 | 深 | 產品介面主導・Feature Grid |
| 007 | Jazz Club | 餐飲甜點 | 深 | 演出時刻表・復古排版 |
| 008 | Premium Car | 零售商品 | 深 | 規格比較・大圖敘事 |
| 009 | Night Spa | 美容健康 | 深 | 低光源氛圍・療程序列 |
| 010 | Architecture Dark | 建築空間 | 深 | 案例索引表・左側索引軌 |
| 011 | Music Festival | 活動組織 | 深 | 海報拼貼・演出名單 |
| 012 | Art Gallery | 創意設計 | 深 | 白盒展間・極簡序列 |
| 013 | Beauty Studio | 美妝美業 | 淺 | 左右分割・柔陰影 |
| 014 | Family Clinic | 美容健康 | 淺 | 頂部掛號條・科別導覽 |
| 015 | Brunch Cafe | 餐飲甜點 | 淺 | 菜單主導・手寫感 |
| 016 | Flower Wedding | 活動組織 | 淺 | 花藝目錄・婚禮流程 |
| 017 | Organic Grocery | 零售商品 | 淺 | 選品架・產地標籤 |
| 018 | Language School | 教育課程 | 淺 | 課程表・分級導覽 |
| 019 | Home Decor | 空間生活 | 淺 | 雜誌式・Home Tour |
| 020 | Pet Clinic | 寵物服務 | 淺 | 圓角膠囊・急診時間條 |
| 021 | Local Farm | 地方品牌 | 淺 | 單欄長卷軸・章節進度 |
| 022 | Bookstore | 地方品牌 | 淺 | 書架索引・選書專欄 |
| 023 | Coworking Space | 空間生活 | 淺 | 方案比較・空間導覽 |
| 024 | Community Festival | 活動組織 | 淺 | 活動日曆・在地敘事 |

> 深色 12 套、淺色 12 套，各佔 50%。

---

## 6. 固定 12 頁結構

每套固定這 12 頁，**檔名不可增減**：

```text
index.html          about.html        services.html     service-detail.html
portfolio.html      reviews.html      faq.html          booking.html
process.html        blog.html         blog-detail.html  contact.html
```

各套依產業調整**導覽用詞**（餐廳的 `services` 叫「菜單料理」、診所叫「看診科別」、
寵物醫院叫「醫療服務」），但檔名固定，讓批次工具與設計師都能預期結構。

| 檔名 | 內容職責 |
|---|---|
| `index` | 首屏 + 核心價值 + 3–4 個內容區塊 + CTA |
| `about` | 品牌故事、理念、團隊、歷程、數字 |
| `services` | 服務／商品／療程總覽，含價格或規格 |
| `service-detail` | 單一項目的深度說明（規格、流程、費用、常見問題） |
| `portfolio` | 作品／案例／醫師／空間的圖像牆 |
| `reviews` | 客戶評價、評分、具體回饋（含負評處理） |
| `faq` | 14–16 題，accordion 可操作 |
| `booking` | 預約／詢價表單，含流程說明與政策 |
| `process` | 服務流程、時程、決策點、交付物 |
| `blog` | 文章列表，含分類與搜尋 |
| `blog-detail` | 單篇文章，含目錄、資料表、作者卡 |
| `contact` | 地址、交通、表單、來訪須知 |

---

## 7. 設計規範

### 7.1 選單（強制）

- **全部繁體中文**，不可出現 `Home` / `About` / `Services` / `Contact`。
- 三種狀態都必須可讀：normal / hover / active（含 `:focus-visible`）。
- 手機抽屜的選單文字也要可讀，且 `z-index` 必須高於漢堡按鈕。
- 漢堡只能出現在**最左或最右**，不可置中。

### 7.2 響應式斷點

```text
1240 / 1080 / 900 / 760 / 420
```

| 斷點 | 主要變化 |
|---|---|
| 1240 | 外殼收窄、卡片間距縮小 |
| 1080 | 桌面選單收進抽屜、漢堡出現、多欄改 2 欄 |
| 900 | 主版型改單欄、圖片改 16:9 |
| 760 | 全部單欄、表格可橫向捲動 |
| 420 | 字級下修、按鈕滿寬、次要資訊隱藏 |

### 7.3 禁止事項

- 禁止「建置中」、「Coming Soon」、「內容待補」、「施工中」、「Lorem ipsum」。
- 禁止空白的子頁、只有標題沒有內容的區塊。
- 禁止跨套複製整份 `style.css`（會失去版型差異）。
- 禁止 `<a>` 內再包 `<a>`（會造成巢狀連結與點擊區錯亂）。
- 禁止用純黑 `#000` 或純白 `#fff` 當大面積底色（深色套用近黑，淺色套用暖白）。

---

## 8. 技術規範

純前端靜態網站，**不需要任何 build 流程**。

| 允許 | 禁止 |
|---|---|
| HTML5 / CSS3 / Vanilla JS | React / Vue / Angular |
| Google Fonts CDN | npm / Vite / Webpack |
| Unsplash 圖庫圖片 | 後端資料庫 / 登入 / 購物車 |
| CSS 自訂屬性（`:root` tokens） | 需要編譯的流程（Sass / TS） |

設計理由：設計師必須能直接打開 `.html` / `.css` / `.js` 修改，不需要安裝開發環境。

### 每套樣板的 CSS 架構

```css
/* 1. Tokens —— 顏色、字體、圓角、陰影、動畫曲線 */
:root{ --paper:#…; --ink:#…; --ff-h:…; --r-lg:…; --ease:…; }

/* 2. Reset */
/* 3. Layout —— .shell / .sec */
/* 4. Type —— .h1 / .h2 / .lede / .muted / .label */
/* 5. 元件 —— .btn / .pill / .card … */
/* … 依樣板編號分節 … */
/* 最後：Footer / Back-to-top / Reveal */
```

`responsive.css` 只放斷點覆寫，不重複定義基礎樣式。

### JS 最小職責

`main.js` 只做六件事：抽屜開關、sticky header、reveal、accordion、篩選、假表單。
所有互動都用原生 API，不使用 jQuery。

---

## 9. 資料層與同步

`data/templates.json` 是**唯一資料來源**，`assets/js/data.js` 是給 `file://` 用的鏡像。

### 9.1 規則

- 兩者筆數必須一致（**24 / 24**）。
- 順序必須一致（以 `id` 比對）。
- `tags` 必須是**陣列**，不可寫成物件。
- `hasZip` 一律 `false`（ZIP 尚未打包）。
- `gallery.js` 的 fallback 只保留 **3 筆**示範資料，避免資料錯誤時誤導。

### 9.2 同步指令

```powershell
node -e "
const fs=require('fs');
const rows=JSON.parse(fs.readFileSync('data/templates.json','utf8'));
const js='// 自動同步，請勿手動分叉\nvar TEMPLATES_DATA = '+JSON.stringify(rows,null,2)+';\nwindow.TEMPLATES_DATA = TEMPLATES_DATA;\n';
fs.writeFileSync('assets/js/data.js',js);
console.log('synced',rows.length,'rows');
"
```

### 9.3 驗證指令

```powershell
node -e "
const fs=require('fs');
const rows=JSON.parse(fs.readFileSync('data/templates.json','utf8'));
const js=fs.readFileSync('assets/js/data.js','utf8');
const m=js.match(/var TEMPLATES_DATA = ([\s\S]*?);\s*window/);
console.log('json:',rows.length,'js:',JSON.parse(m[1]).length);
"
```

### 9.4 Prompt 索引

修改任何 `prompt.md` 後，執行：

```powershell
python data/build_prompts.py
```

會重新產生 `assets/js/prompts.js`（內嵌 24 份全文），讓 Prompt 視窗在 `file://` 也能開啟。

---

## 10. 截圖規範

所有縮圖使用 **Microsoft Edge**，且截圖前必須等待。

| 項目 | 規格 |
|---|---|
| 瀏覽器 | Microsoft Edge（Playwright `channel="msedge"`） |
| 視窗 | `1440 × 2200` |
| 等待 | 載入後 3000ms → 喚醒 lazy 圖與 reveal → 再 2000ms |
| 格式 | JPEG q=82 |
| 輸出 | `templates/template-XXX-slug/assets/img/preview.jpg` |
| 鏡像 | `assets/img/previews/template-XXX.jpg` |

**縮圖不可**：只截 Hero、截到 loading、截到破圖、截到選單文字看不見、做成單張海報。

```powershell
python C:\Users\no2so\AppData\Local\Temp\opencode\shoot.py check template-020-pet-clinic
python C:\Users\no2so\AppData\Local\Temp\opencode\shoot.py shoot template-020-pet-clinic
```

---

## 11. 圖片規範

- 全部示意圖片來自 **Unsplash**（`images.unsplash.com`），無浮水印、無需登入。
- 每張圖使用前以 HTTP 請求驗證可載入（200）。
- **光驗證 200 不夠**：Unsplash 的 ID 與內容常常不符，本專案每一批新圖都
  以 contact sheet 截圖**逐一目視比對**，確認照片內容與 `alt` 一致後才寫入頁面。
- **不得**使用：競爭對手網站圖片、Google 圖片搜尋結果、有浮水印、需登入、來源不明的商業攝影。
- 每套都有 `assets/img/image-sources.md` 記錄 ID、內容、出現頁面與檢查狀態。
- 正式交付客戶前，**請替換為客戶自有或已授權圖片**。

### 每套的最低圖片量

**≥ 25 張不同的 Unsplash ID**，分佈於 12 頁，不可集中在首頁。

---

## 12. 單套樣板的檔案說明

```text
template-020-pet-clinic/
├── index.html … contact.html     12 個頁面
├── template.json                 機讀資料（id / slug / pageCount / hasZip / pages）
├── tags.json                     標籤與功能清單（features ≥ 8 項）
├── prompt.md                     18 章 AI 生成提示（含差異聲明）
├── README.md                     該套的修改指引（含 Model: kimi-k3.1-pro）
└── assets/
    ├── css/style.css             設計系統（tokens + 元件）
    ├── css/responsive.css        5 個斷點
    ├── js/main.js                互動（無框架）
    └── img/
        ├── preview.jpg           首頁截圖 1440×2200
        └── image-sources.md      圖片來源與驗證紀錄
```

### `prompt.md` 的 18 章

1. 樣板一句話定位
2. 適合產業
3. 不適合產業
4. 視覺方向
5. 色彩策略
6. 版型策略
7. Hero Pattern
8. Navigation Pattern
9. Content Rhythm
10. 圖片風格要求
11. 圖片數量要求
12. 12 頁內容定位
13. SEO 關鍵字策略
14. CTA 策略
15. RWD 規則
16. 可替換內容
17. 禁止事項
18. 與相似樣板的差異說明

第 18 章必須包含這句話：
**「本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。」**

---

## 13. 如何修改

### 13.1 改品牌名

1. 搜尋品牌中文名與英文名。
2. 同步位置：每頁 `<title>`、`og:title`、Schema `name`、header `.brand`、
   drawer 品牌、footer `.brand`、`template.json`、`tags.json`、`prompt.md`。

### 13.2 改主色與字體

改 `assets/css/style.css` 最上方的 `:root`：

```css
:root{
  --paper:#fbf8f2;   /* 底色 */
  --ink:#1c241f;     /* 內文 */
  --green:#1f4a3a;   /* 主色 */
  --peach:#e5a077;   /* 強調／CTA */
  --ff-h:"Nunito",sans-serif;
}
```

> 只改 tokens 就能換整體氣質，但**不要只改顏色就當成新樣板**。

### 13.3 改圖片

把 `src` 的 Unsplash URL 換成客戶圖，或下載到 `assets/img/` 改成相對路徑：

```html
<img src="assets/img/hero.jpg" alt="…" width="900" height="1058" loading="lazy">
```

記得保留 `alt`（描述「主體 + 動作 + 環境」，不是「圖片」）。

### 13.4 改選單

**兩處必須同步**：

- 桌面：`<nav class="navpill">`（或該套對應的 nav 容器）
- 手機：`<nav class="drawer__nav">` 或 `.mnav`

新增頁面時，兩處都要加，並確認 `aria-expanded`、`aria-controls` 沒被破壞。

### 13.5 改 SEO

每頁 `<head>` 需具備：

```html
<title>主題｜品牌・副標</title>
<meta name="description" content="…">
<link rel="canonical" href="https://example.com/…">
<meta property="og:title" content="…">
<meta property="og:description" content="…">
<meta property="og:image" content="…">
<meta property="og:url" content="…">
<script type="application/ld+json">{ … }</script>
```

上線前把 `example.com` 全部換成實際網域。

### 13.6 改表單

表單目前是**假送出**（`data-fake`），只顯示成功訊息，不會傳送資料。
接後端時：

1. 移除 `data-fake`，改為 `action="你的端點" method="post"`。
2. 保留 `.form-ok` 元素作為成功訊息容器。
3. 加上 CSRF token 與伺服器端驗證。

---

## 14. 如何新增一套樣板

1. **先讀 `data/layout-assignment.json`**，確認 `heroPattern` / `navigationPattern` /
   `contentRhythm` 未與他人重複（六項中至少四項要不同）。
2. 在 `templates/` 建立 `template-0XX-slug/`。
3. 從 `:root` tokens 開始寫 `style.css`（**不可複製他套 CSS**）。
4. 寫 `index.html`（含 header / drawer / footer）。
5. 手寫 11 個內頁 body，放進 `_src/template-0XX-slug/`，再用組裝器輸出：

   ```powershell
   python C:\Users\no2so\AppData\Local\Temp\opencode\asm.py template-0XX-slug about
   ```

6. 補 `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md`。
7. 截圖：

   ```powershell
   python C:\Users\no2so\AppData\Local\Temp\opencode\shoot.py shoot template-0XX-slug
   ```

8. 驗收：

   ```powershell
   python data/verify.py template-0XX-slug
   ```

9. 更新 `data/templates.json`、同步 `assets/js/data.js`、執行 `python data/build_prompts.py`。

---

## 15. ZIP 打包

**目前全部 `hasZip: false`，尚未打包。**
主展示站的卡片與詳情頁會顯示「**ZIP 待打包**」，按鈕為非連結狀態，
不會連到不存在的檔案。

### 打包指令

```powershell
# 單套
Compress-Archive -Path templates\template-020-pet-clinic\* `
  -DestinationPath downloads\template-020-pet-clinic.zip -Force

# 全部 24 套
Get-ChildItem templates -Directory | ForEach-Object {
  $zip = "downloads\$($_.Name).zip"
  Compress-Archive -Path "$($_.FullName)\*" -DestinationPath $zip -Force
  Write-Host "packed $zip"
}
```

### 打包後必做

1. `templates/*/template.json` 的 `hasZip` 改為 `true`
2. `data/templates.json` 對應的 `hasZip` 改為 `true`
3. 同步 `assets/js/data.js`（見 §9）
4. 確認 `zipUrl` 路徑存在，且主展示站按鈕變成可下載

---

## 16. 驗收清單

### 主展示站

- [x] `index.html` 可直接開啟
- [x] `template-detail.html` 可讀取 query string
- [x] 樣板卡片 24 張正常顯示
- [x] 左側篩選可用（產業／背景／版型／功能）
- [x] Grid / List 切換可用
- [x] 搜尋即時過濾
- [x] 所有選單文字為繁體中文、無亂碼
- [x] 選單文字與背景對比清楚
- [x] `data/templates.json` 與 `assets/js/data.js` 筆數一致（24 / 24）
- [x] `gallery.js` fallback 只保留 3 筆
- [x] ZIP 按鈕顯示待打包且不可點
- [x] Prompt 按鈕可用（`file://` 亦可）
- [x] Preview 按鈕可用

### 每套樣板（× 24）

- [x] 12 個 HTML 頁面，皆可開啟
- [x] 12 頁對齊同一版型語言，不是只改首頁
- [x] 沒有空白子頁、沒有「建置中」
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md`
- [x] `assets/img/image-sources.md` / `assets/img/preview.jpg`
- [x] `assets/css/style.css` / `responsive.css` / `assets/js/main.js`
- [x] `hasZip = false`
- [x] 選單全繁中、無亂碼、對比清楚
- [x] 手機漢堡在最左或最右，抽屜高於 header
- [x] FAQ accordion 可操作
- [x] 表單假送出可用
- [x] ≥ 25 張不同圖片，全部可載入且 alt 與內容相符
- [x] SEO meta / OG / canonical / JSON-LD 完整
- [x] 無水平溢出（1440 / 1024 / 390 驗證）

### 截圖

- [x] 使用 Edge
- [x] 截圖前等待（3000 + 2000ms）
- [x] 縮圖不是 loading 或破圖
- [x] 縮圖能看出版型
- [x] 兩處 preview 路徑都存在（24 / 24）

### 自動驗收

```powershell
python data/verify.py
```

輸出應為 24 個 `[OK]`，`0 issues`。

---

## 17. 已知限制

| 限制 | 說明 | 解法 |
|---|---|---|
| ZIP 未打包 | 全部 `hasZip: false` | 見 §15 |
| 表單不送資料 | 假送出，僅前端提示 | 見 §13.6 |
| 圖片為示意 | Unsplash 圖片，非客戶資產 | 交付前替換 |
| 地圖為示意 | 部分頁面用圖片代替 iframe | 見各套 README |
| `file://` 限制 | 部分瀏覽器阻擋 fetch | 已用 `data.js` / `prompts.js` 內嵌規避 |
| 文案為示範 | 數字與人名皆為虛構範例 | 交付前替換為真實資料 |

---

## 18. 授權與免責

- **程式碼**（HTML / CSS / JS）：可自由修改、商用、再散布。
- **圖片**：來自 Unsplash，依 [Unsplash License](https://unsplash.com/license) 可免費商用，
  但不得轉售原圖，也不代表可作為品牌專屬商品照。
- **文案**：本專案所有品牌名、人名、數字、地址、電話皆為**虛構示範**，
  如有雷同純屬巧合，不可直接作為真實營業資訊使用。
- **醫療 / 金融 / 法律相關樣板**：內容僅為版型示意，不構成專業建議，
  正式上線前須由具資格人員審閱。

> 本專案為 **AI-assisted static website template gallery**，
> 全程使用 **KIMI K3.1 Pro** 完成。
> 正式交付客戶前仍需人工檢查圖片授權、文案、連結、無障礙與 SEO 設定。
