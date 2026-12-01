# Bookstore — 暖棕紙感獨立書店樣板

> 全職設計視角 T022 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把書店做成一座**分類書架索引**：首屏不是大圖，而是五座書架加三個服務格，
讓人一眼看見「這間店是怎麼分類世界的」。全站以暖白紙底、細線格框與等寬編號構成，
讀起來像一本目錄，而不是型錄。

設計語言：**Shelf Index**——書架格線、分類代碼（A-01 / B-02）、細線分隔、長文閱讀節奏。

## 2. 適合產業

- 獨立書店、二手書店、專賣書店（藝術、童書、建築）
- 出版社、地方誌、獨立刊物
- 閱讀空間、圖書咖啡廳
- 知識型品牌（課程、研究機構、檔案館）

不適合：大量 SKU 的電商、高彩度娛樂產業、以視覺作品為主的畫廊。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Knowledge Hub 知識中心型 |
| Hero Pattern | `shelf-index-hero` |
| Navigation | `top-navigation-with-search`（三層 header + 常駐搜尋） |
| Content Rhythm | `knowledge-shelf-selection` |
| 字體 | Spectral + Noto Serif TC（標題與長文）、Barlow（小標）、IBM Plex Mono（編號與價格） |
| 主色 | `#f7f2e7` 紙底 / `#211d18` 墨 / `#38493c` 墨綠 / `#8d4230` 鏽紅 |
| 特色 | 8 格書架索引、書目 row 清單、即時搜尋、長文 70ch 欄寬 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 書架索引 8 格、本月選書大卡、本週講座、讀者回饋、書店數字、閱讀筆記、到店資訊 |
| `about.html` | 起源（2016）、七年七個轉折時間軸、兩位店主、空間數字 |
| `services.html` | 五座書架分類 + 32 本書目，可用 chips 篩選 |
| `service-detail.html` | 本月選書深度介紹：作者、譯者、節錄、推薦理由 |
| `portfolio.html` | 活動講座列表（含報名狀態與場地） |
| `reviews.html` | 讀者回饋（含店長回覆） |
| `faq.html` | 12 題：代訂、退換、折扣、空間使用、寄書 |
| `booking.html` | 講座報名表單 |
| `process.html` | 選書五步驟 + 我們拒絕過的書 |
| `blog.html` | 閱讀筆記專欄（8 篇列表） |
| `blog-detail.html` | 書評長文（四節、引文、作者區、相關文章） |
| `contact.html` | 交通、聯絡、表單、三種抵達方式 |

## 5. 如何修改品牌名稱

1. 搜尋 `頁間書店` 與 `Between Pages Books`，替換為客戶品牌。
2. 需同步修改：`<title>`、`og:title`、`schema` 的 `name`、header `brandmark`、footer `footer__brand`、drawer 標頭。
3. footer 的 `shelflabel`（目前寫「3,240 books in shelf」）建議一併改為實際藏書量。

## 6. 如何替換圖片

圖片格式：`https://images.unsplash.com/photo-XXXX?w=800&q=80`

- **換 URL**：改 `photo-` 後的 ID，保留 `w` 參數。
- **改本地圖**：下載到 `assets/img/`，把 `src` 改成相對路徑。
- 建議尺寸：書架與空間 1200–1600px 寬、單書 800px、人物 400px。

這套版型**不依賴大圖**，替換圖片時請優先選擇「暖色、自然光、有紙張或木質質感」的照片，
避免冷色或高對比的商業攝影，否則會破壞紙感。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 客戶自有攝影（店內實拍最佳）
- 已授權的出版品封面照（需取得出版社同意）
- 付費圖庫

不得使用：其他書店網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改 Line / IG / 電話

- 電話：搜尋 `+886227660182` 與 `02 2766 0182`
- Email：`hello@betweenpages.tw`
- 社群：footer 的社群連結目前為 `#`，請替換為實際網址
- 抽屜底部（`.drawer__foot`）另有一組電話與 Email，需同步

## 9. 如何修改 Google Map

`contact.html` 目前使用示意圖（`.map` 內的 `<img>`）。正式上線請替換為：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="360"
    style="border:0;filter:sepia(.15) saturate(.9)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="頁間書店位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合紙感色調，可依需求調整或移除。

## 10. 如何修改 SEO title / description

每頁 `<head>` 都有完整欄位，逐頁修改：

```html
<title>頁面名稱｜頁間書店 Between Pages Books</title>
<meta name="description" content="120–155 字，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

首頁 Schema 為 `BookStore`，請更新 `address`、`geo`、`telephone`、`openingHoursSpecification`，
並用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn` | 講座報名、表單送出 |
| 次 CTA | `.btn--line` | 「全部文章」、「載入更早」 |
| 文字連結 | `.link-underline` | 段落中的延伸閱讀 |

這套版型的 CTA 刻意**不是「購買」**，而是「報名」與「找書」。
若要改成電商導向，請先評估是否需要調整 `services` 與 `service-detail` 的資訊結構。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站會顯示「ZIP 待打包」且按鈕不可點。

打包方式：

```powershell
Compress-Archive -Path templates\template-022-bookstore\* `
  -DestinationPath downloads\template-022-bookstore.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與紙底對比清楚（墨 `#211d18` / 紙 `#f7f2e7`）
- [x] 手機漢堡固定於右側
- [x] FAQ accordion 可操作
- [x] 表單假送出有提示
- [x] 圖片 26 張，全部可顯示
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。