# Fashion Boutique — 黑白灰精品選物沙龍樣板

> 全職設計視角 T003 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「少買一點、買對一點」當成服務的精品選物沙龍網站。全站以近黑底色、骨白文字、
單一低彩度暖灰點綴，配合高對比 Didot 系襯線與幾何無襯線，讀起來像一本印刷 Lookbook，
而不是一個型錄。

設計語言：**Gallery Wall**——髮絲線、展覽標籤式圖說、錯落的季節章節、極大留白，
以及「沒有購物車，只有預約試穿」的單一動線。

## 2. 適合產業

- 精品服飾選物店、設計師品牌代理
- 手工訂製（大衣、西裝外套、長褲）
- 羊絨、針織、皮件專門店
- 採預約制的高單價服飾沙龍
- 畫廊式陳列的服裝品牌形象站

不適合：快時尚電商、大量 SKU 的零售列表、需要明亮高彩度的童裝或運動品牌。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Lookbook Gallery 型 |
| Hero Pattern | `editorial-split-lookbook`（左 3:4 直圖／右文字，非滿版大圖） |
| Navigation | `minimal-center-logo-top`（Logo 置中，左右各 3–4 連結；手機漢堡固定最右） |
| Content Rhythm | `lookbook-season-editorial` |
| 字體 | Bodoni Moda（英文襯線）、Noto Serif TC（中文標題）、Archivo + Noto Sans TC（內文） |
| 主色 | `#0c0b0a` 背景 / `#f3f0ea` 骨白 / `#c2b2a0` 暖灰點綴 |
| 特色 | 錯落章節卡、橫向 Lookbook 影像帶、商品索引橫列、三頁籤規格、無購物車 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 左右分割首屏、四章索引、影像帶、材質編輯、選品索引 6 件、流程預覽、評價、預約表單 |
| `about.html` | 起源敘事、六個年份時間軸、三條不讓步原則、三位團隊、四項數字 |
| `services.html` | 四章商品目錄（大衣 6 / 針織 6 / 襯衫 9 / 皮件 4）+ 售後保養價目表 6 項 |
| `service-detail.html` | 雙面羊絨大衣：規格表、尺寸／工序／布料三頁籤、五件注意事項、四件搭配 |
| `portfolio.html` | Lookbook 14 張作品牆 + 六類篩選 + 拍攝現場三則筆記 |
| `reviews.html` | 4.9 星摘要、星等分佈圖、一則長評、9 則原文（含 3 星與 4 星）與店家回覆 |
| `faq.html` | 12 題 accordion（預約、消費、尺寸、訂製、退換、保養、交通、寵物、購物車、送修、包裝、價格） |
| `booking.html` | 10 欄位預約表單 + chip 複選、側欄三盒、七條預約規則、三種替代方式 |
| `process.html` | 五階段訂製流程、時間表與三種品項費用、五條內部標準 |
| `blog.html` | 一篇精選 + 9 篇列表（含分類篩選）、三位作者 |
| `blog-detail.html` | 約 2,300 字長文（六節）、目錄側欄、兩張圖說、作者區、相關文章 |
| `contact.html` | 聯絡三欄、表單、地圖示意、三種交通方式 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `ATELIER NOIR` 與 `選品沙龍`，替換為客戶品牌（英文與中文）。
2. `<title>`、`og:title`、Schema 的 `name` / `alternateName` 需同步。
3. Header 的 `.logo__en` / `.logo__zh`、Footer 的 `.footer__mark` + `span` 共四處。
4. 品牌字變長時，調整 `style.css` 中 `.logo__en` 的 `letter-spacing` 與 `.footer__mark` 的 `font-size` clamp。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN：

```text
https://images.unsplash.com/photo-XXXXXXXXXXXXX-XXXXXXXXXXXX?w=1200&q=80
```

- **換 URL**：改 `photo-` 後的 ID 即可，`w` 參數建議保留（Hero 1000–2000、區塊 700–1200、縮圖 500）。
- **改本地圖**：下載到 `assets/img/`，把 `src` 改為 `assets/img/your-photo.jpg`。
- 全站圖片以 CSS `filter: grayscale(1)` 轉灰階，hover 時回彩。若換成彩色圖，此效果會更明顯；若希望永遠保持灰階，刪除 `style.css` 中 `.fig:hover img`、`.chapter:hover img`、`.look:hover img` 三條規則。

替換後請同步更新 `alt` 描述（SEO 與無障礙）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前請替換為客戶自有攝影、已授權商業圖片或付費圖庫。
不得使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **電話**：搜尋 `+886225580180` 與 `02 2558 0180`（含 `tel:` 連結，共 4 處：header 無、drawer、footer、booking/faq 內文）。
- **Email**：搜尋 `atelier@noir-select.com`。
- **Instagram / Pinterest / Line**：`contact.html` 的 Social 列與 footer 的 `href="#"`。

## 9. 如何修改 Google Map

`contact.html` 目前使用示意圖（`.map` 內的 `<img>`）。正式上線請替換為 iframe：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;aspect-ratio:21/9;display:block;filter:grayscale(1) contrast(1.05) brightness(.8)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="ATELIER NOIR 位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合黑白調，可依需求移除。同時刪除 `.map__pin` 的標籤。

## 10. 如何修改 SEO title / description

每頁 `<head>` 都有：

```html
<title>頁面名稱｜ATELIER NOIR 選品沙龍・一句話賣點</title>
<meta name="description" content="120–155 字，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema 分佈：首頁與 contact 為 `ClothingStore`、services 為 `CollectionPage`、
service-detail 為 `Product`、blog-detail 為 `Article`、faq 為 `FAQPage`、
process 為 `HowTo`、booking 為 `ReserveAction`。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--fill` | Hero、頁尾區塊、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、區塊尾端 |
| 文字連結 | `.link-line` | 區塊右側「看更多」 |

按鈕文字包在 `<span>` 內（hover 遮罩效果需要），不可刪除。
若要統一指向外部預約系統，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`。若要打包：

```powershell
Compress-Archive -Path templates\template-003-fashion-boutique\* -DestinationPath downloads\template-003-fashion-boutique.zip -Force
```

打包後將 `template.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] 首頁僅一個 h1，內頁各一個 h1
- [x] 所有 img 皆有具體 alt
- [x] 全站選單為繁體中文，無亂碼
- [x] 選單文字對比清楚（骨白 `#f3f0ea` / 近黑 `#0c0b0a`，hover 轉暖灰）
- [x] 手機漢堡固定於最右側，可開可關，Esc 可關，點連結自動關
- [x] FAQ accordion 可展開（單開）
- [x] 表單假送出有成功提示，不實際傳送
- [x] 圖片 29 個獨立 ID、79 個 img 節點，全部 HTTP 200
- [x] 無購物車、無會員、無價格篩選
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 皆存在

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。