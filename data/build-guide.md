# 交件施工規範（給每一套樣板的施工者）

> 適用：全職設計視角 T001–T024。此文件為**共同契約**，不取代各套的個別設計判斷。

---

## 0. 你現在要交付什麼

一套 **12 頁完整靜態網站**，放在 `templates/template-XXX-slug/`。

你不是在產生模板，你是在**替一個真實產業的業主設計品牌官網**。
評分標準是：把這套網站單獨拿給設計師看，他會問「這是哪家代理商做的？」而不是「這用什麼模板？」

### 禁止

- 禁止用一個 generator 一次產生全部頁面（會被視為不合格）
- 禁止 12 頁只做完首頁、內頁用「建置中 / Coming Soon / 內容待補」
- 禁止與其他樣板共用同一套 CSS（每套的 `assets/css/style.css` 必須自己寫）
- 禁止只改顏色、只改文案、只改圖片就交件
- 禁止 Bootstrap 預設外觀（可用 CDN，但必須大幅覆寫，且內頁不可長得像 Bootstrap 卡片）

---

## 1. 目錄結構（嚴格）

```
templates/template-XXX-slug/
  index.html
  about.html
  services.html
  service-detail.html
  portfolio.html
  reviews.html
  faq.html
  booking.html
  process.html
  blog.html
  blog-detail.html
  contact.html
  template.json
  tags.json
  prompt.md
  README.md
  assets/
    css/
      style.css
      responsive.css
    js/
      main.js
    img/
      preview.jpg
      image-sources.md
```

---

## 2. 每頁 `<head>` 必備

```html
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>頁面名稱｜品牌名・一句話賣點</title>
<meta name="description" content="120–155 字，含主要關鍵字，具體不空泛。">
<link rel="canonical" href="https://example.com/templates/template-XXX-slug/PAGE.html">
<meta property="og:type" content="website">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://images.unsplash.com/photo-XXXX?w=1600&q=80">
<meta property="og:url" content="https://example.com/templates/template-XXX-slug/PAGE.html">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#你的主色">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://images.unsplash.com">
<link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/responsive.css">
<script type="application/ld+json">{ ... Schema ... }</script>
</head>
```

- 首頁 `<h1>` **只能一個**；每個 `<section>` 要有 `<h2>` 或等效標題
- 所有 `<img>` 必須有具體 `alt`（描述畫面內容，不是「圖片」）
- 實體店家首頁：`LocalBusiness` / `BarOrPub` / `Restaurant` / `MedicalClinic` 等
- 公司與軟體：`Organization` 或 `SoftwareApplication`
- 文章頁：`Article`；FAQ 頁：`FAQPage`

---

## 3. 選單規則（最高優先）

### 3.1 全部繁體中文
挑 6–7 項，依產業調整用詞，但必須是繁體中文（品牌名、專有名詞可保留英文）。

### 3.2 選單文字必須清楚可見
- 一般 / hover / active / focus / 手機展開後，四個狀態都要可讀
- 深底配淺字，淺底配深字；對比至少 4.5:1
- 漢堡按鈕本身不可與背景同色

### 3.3 手機漢堡選單
- 位置：**最左或最右**（不可置中、不可蓋 Logo）
- 斷點：≤ 900px 切換
- 展開後：全螢幕或側滑面板，連結逐項淡入，`body` 鎖滾動，`Esc` 可關，點連結自動關
- 面板內字級 ≥ 18px，行高足夠，最後要有聯絡資訊

---

## 4. RWD

| 斷點 | 行為 |
|---|---|
| ≥ 1240 | 完整版型，可 3–4 欄 |
| 1080 | 降為 2 欄，側欄收起 |
| 900 | 切換漢堡選單 |
| 760 | 全部單欄，內文 15–16px |
| 420 | 縮小字距與區塊間距，避免換行孤字 |

- 圖片不可破版：一律 `object-fit:cover` + 固定 `aspect-ratio`
- 按鈕最小 44×44px
- 不用 `100vh` 當唯一高度（手機瀏覽器工具列會吃版面）；用 `svh` + `min-height` 上限

---

## 5. 圖片

### 5.1 來源
全部使用 Unsplash CDN，格式：

```
https://images.unsplash.com/photo-XXXXXXXXXXXXX-XXXXXXXXXXXX?w=1200&q=80
```

`data/image-pool.md` 內是**已驗證可載入**的 ID 清單（HTTP 200/206）。優先用裡面的 ID。
若你要用清單外的 ID，**必須先驗證**：

```powershell
# 逐一驗證，回 404 就不能用
Invoke-WebRequest -Method Head -Uri "https://images.unsplash.com/photo-XXX?w=200&q=40"
```

### 5.2 數量
每套至少 **25 張**：

| 類型 | 最少 |
|---|---:|
| Hero | 1 |
| 服務 / 商品 / 方案 | 6 |
| 作品 / 案例 / 情境 | 8 |
| Blog | 4 |
| Contact / 場域 | 2 |
| 品牌細節 | 2 |

### 5.3 禁止
浮水印、403/404、需登入、競爭對手圖、明顯他牌商品照、Google 圖片搜尋結果。

### 5.4 `assets/img/image-sources.md`
必須列出：檔名/URL、用途、來源、檢查狀態、備註。

---

## 6. CSS 組織（每套自己寫）

`style.css` 建議分段，並用 CSS 變數集中色彩與字體：

```css
/* 1. Tokens */
:root{ --ink:#..; --accent:#..; --ff-display:..; --pad:clamp(20px,5vw,96px); }

/* 2. Reset */
/* 3. Type scale */
/* 4. Layout primitives */
/* 5. Header / Nav / Drawer */
/* 6. Hero */
/* 7~. 各區塊 */
/* 最後. Utilities / reveal / focus-visible */
```

`responsive.css` 只放斷點覆寫，不要重複定義顏色。

**設計品質的最低要求**（做不到就是不合格）：

1. **字體配對有理由**：中文標題與英文標題要來自不同字族，且字距、行高經過調整（不是預設）。
2. **層級清楚**：全站至少三種字級節奏（H1 / H2 / 小標 / 內文 / 標籤），且小標使用寬字距大寫英文。
3. **不是「Hero + 三卡片 + FAQ + CTA」**：每一套的首頁 section 排列必須不同，且至少有一個「只有這套才有」的簽名區塊。
4. **留白是設計**：區塊垂直間距用 `clamp()`，桌面 90–150px，手機 52–72px。
5. **細節**：hover 過場 ≥ 300ms 且用 `cubic-bezier`；focus-visible 可見；`::selection` 有處理；捲動進場動畫用 IntersectionObserver 且尊重 `prefers-reduced-motion`。
6. **不要滿版漸層色塊當圖片**：至少 25 張真圖。

---

## 7. JavaScript（`assets/js/main.js`）

必備：

- 手機選單開關（含 Esc、resize 自動關）
- FAQ accordion（單開、`aria-expanded`、`max-height` 過場）
- 表單假送出（`preventDefault`，顯示成功訊息，**不可真的送出**）
- 捲動進場（IntersectionObserver）
- 若樣板有 Slider 標記，才實作輪播（含 dots、箭頭、hover 暫停）

禁止：任何需要後端、需要 build、`file://` 下會壞掉的功能。

---

## 8. 內頁品質

每頁都要有 **實質內容**，且與首頁同一設計語言。

| 頁面 | 最低內容要求 |
|---|---|
| `about` | 起源敘事、時間軸或歷程（≥5 節）、理念（≥3 條）、團隊（≥3 人，含照片） |
| `services` | 分類架構 + 至少 12 個項目（名稱、說明、價格或規格） |
| `service-detail` | 單一項目深度拆解（規格表、流程、注意事項、相關推薦） |
| `portfolio` | 至少 8 個作品/空間，每項有圖與說明；含篩選或分組 |
| `reviews` | 至少 6 則評論（姓名、身份、日期、內容），加總體評分區塊 |
| `faq` | 至少 10 題，答案 60–120 字，具體、不敷衍 |
| `booking` | 完整表單（≥8 欄位）+ 規則說明 + 側欄資訊 |
| `process` | 至少 5 個步驟，每步有名稱、說明、時間或產出 |
| `blog` | 1 篇精選 + ≥6 篇列表（圖、標題、摘要、日期） |
| `blog-detail` | 長文 ≥1200 字，含 ≥3 個 H2、引言、圖與圖說、作者區 |
| `contact` | 聯絡方式、表單、地圖區塊、交通說明 |

---

## 9. 資料檔

### `template.json`
```json
{
  "id": "template-XXX",
  "slug": "slug",
  "name": "Name",
  "description": "一句話定位，40–70 字。",
  "industry": "...",
  "industryCategory": "...",
  "colorTheme": "...",
  "backgroundMode": "dark | light",
  "layoutType": "...",
  "heroPattern": "...",
  "navigationPattern": "...",
  "contentRhythm": "...",
  "previewImage": "assets/img/preview.jpg",
  "zipFile": "../../downloads/template-XXX-slug.zip",
  "hasZip": false,
  "promptFile": "prompt.md",
  "pageCount": 12,
  "imageRich": true,
  "status": "candidate",
  "isFeatured": false,
  "isHidden": false,
  "generatedBy": "kimi-k3.1-pro",
  "imagePolicy": "圖片僅作為設計示意，正式交付前請替換為客戶自有或授權圖片。",
  "pages": [ ... 12 個檔名 ... ]
}
```

### `tags.json`
```json
{
  "id": "template-XXX",
  "name": "...",
  "industryCategory": "...",
  "industry": ["...", "..."],
  "colors": ["深色底", "...", "..."],
  "backgroundMode": "dark",
  "features": ["...", "...", "...", "...", "...", "...", "...", "...", "...", "..."],
  "layout": ["...", "...", "..."],
  "pages": 12,
  "hasZip": false,
  "hasPrompt": true,
  "hasPreview": true,
  "imageRich": true,
  "status": "candidate"
}
```

`features` 至少 8 項，且要是**真的存在於網站上的功能**。

### `prompt.md`
必備 18 章（見主文件 §19），且必須寫明：

> 本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

### `README.md`
必備 13 項（見主文件 §20），最後要有：

```md
## 生成資訊
- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation
```

---

## 10. 縮圖（重要）

```powershell
python C:\Users\no2so\AppData\Local\Temp\opencode\shoot.py template-XXX-slug
```

若腳本不存在，用下列邏輯手動截圖：

- 瀏覽器：**Microsoft Edge**（`channel="msedge"`）
- 視窗：`1440 × 2200`
- 載入後 **等待 3000ms**，再把 `[data-reveal]` 全部加上 `is-in`、
  把 `img[loading=lazy]` 改成 `eager`，再等 **2000ms**，才截圖
- 存到 `templates/template-XXX-slug/assets/img/preview.jpg`（JPEG q=82）
- 同時複製到 `assets/img/previews/template-XXX.jpg`

縮圖不可：只有 Hero、截到 loading、截到破圖、截到選單文字看不見。

---

## 11. 交件前自檢（逐項打勾，寫在回報裡）

```
[ ] 12 個 html 都存在且 > 8KB
[ ] 每頁 <title> / description / og:* / canonical 都存在
[ ] 只有首頁有 h1，且只有一個
[ ] 所有 img 有 alt
[ ] 選單全繁中、無亂碼
[ ] 選單文字對比清楚（含 hover / active / mobile）
[ ] 手機漢堡在最左或最右，可開可關
[ ] FAQ 可展開
[ ] 表單假送出有提示
[ ] 沒有「建置中 / 待補 / Coming Soon」
[ ] 圖片 25 張以上，全部 200
[ ] template.json / tags.json / prompt.md / README.md / image-sources.md 都存在
[ ] preview.jpg 存在（1440 寬）
[ ] hasZip = false
```

---

## 12. 與其他樣板的差異（必讀）

施工前先讀 `data/layout-assignment.json` 中屬於你的那一筆，確認：

- `heroPattern` 不可與其他樣板相同
- `navigationPattern` 不可與其他樣板相同
- `contentRhythm` 不可與其他樣板相同
- 至少 3 個區塊的排列／比例在別套找不到

若你覺得分配到的版型不適合該產業，**可以微調**，但必須在 `template.json` 與回報中說明調整理由，且仍需保持與其他樣板的差異。