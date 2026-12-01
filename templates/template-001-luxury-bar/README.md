# Luxury Bar — 黑金低光源餐酒館樣板

> 全職設計視角 T001 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「夜晚的安靜」當成服務的黑金餐酒館網站。全站以近黑底色、單一金色高光、
低照度現場攝影與襯線英文字構成，讀起來像一本印刷酒單，而不是型錄。

設計語言：**After Hours**——低光源、帳簿式酒單、時刻表節奏、巨型外框字收尾。

## 2. 適合產業

- 酒吧、餐酒館、Speakeasy、Wine Bar
- 爵士演出空間、音樂酒吧
- 夜間活動品牌、私人會所
- 烈酒品牌形象站、飯店附設酒吧

不適合：親子餐廳、需要高亮度的醫療或教育產業、大量 SKU 的電商。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | 大圖沉浸式 Hero |
| Hero Pattern | `fullscreen-atmosphere-hero` |
| Navigation | `top-navigation-mobile-drawer`（手機漢堡固定最右側） |
| Content Rhythm | `visual-story-menu-event-booking` |
| 字體 | Cormorant Garamond（英文襯線）、Noto Serif TC（中文標題）、Inter + Noto Sans TC（內文） |
| 主色 | `#08070a` 背景 / `#c9a24a` 金色 / `#efe9dd` 骨白 |
| 特色 | Ledger 酒單（hover 換圖）、Mosaic 空間牆、時刻表列、film grain |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 沉浸首屏、Ticker、品牌故事、簽名酒單、本週現場、空間六種光、主理人引言、評論 Slider、訂位表單 |
| `about.html` | 起源宣言、五個年份轉折、四條信念卡、四位團隊、數字牆 |
| `services.html` | 五章酒單（簽名 / 桶陳 / 無酒精 / 深夜廚房 / 搭配建議），左側 sticky 章節導覽 |
| `service-detail.html` | 單杯「金色時差」：配方表、風味曲線、四段工法、搭配建議、其他推薦 |
| `portfolio.html` | 四區空間、Mosaic 圖輯 8 張、包場方案 4 格、包場服務內容 |
| `reviews.html` | 評分摘要 4 格、8 則評論卡、一則長篇引言 |
| `faq.html` | 12 題 accordion，含訂位、低消、服裝、交通、包場、寄酒 |
| `booking.html` | 訂位表單（座位 / 場合 chip 選擇）、側欄 4 個資訊盒、三步驟流程 |
| `process.html` | 六個服務環節、開店前三小時、包場四步驟、五條服務標準 |
| `blog.html` | 一篇精選大圖 + 七篇列表 |
| `blog-detail.html` | 長文五節、引言、圖說、作者區、相關文章 |
| `contact.html` | 三欄聯絡資訊、表單、地圖示意、交通說明 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `NOIR D'OR` 與 `墨金酒廊`，替換為客戶品牌（含英文與中文）。
2. `index.html` 的 `<title>`、`og:title`、Schema 中的 `name` 需一併修改。
3. Header 與 Footer 的 `brand__name`、`brand__sub`、footer wordmark 三處需同步。
4. 頁尾的 `footer__wordmark` 字數若變長，請調整 `style.css` 中的 `font-size` clamp 值。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結，格式為：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式（任選一種）：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留（效能）。

**B. 改為本地圖**：把圖片下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：Hero 2000px 寬、區塊圖 1000–1200px、縮圖 600px。

修改後請確認 `alt` 文字仍描述新圖片內容（SEO 與無障礙）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有攝影
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得直接使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改 Line / IG / 電話

- **電話**：搜尋 `+886227000000` 與 `02 2700 0000`（含 `tel:` 連結）。
- **Email**：搜尋 `hello@noirdor.com`、`event@noirdor.com`。
- **Instagram / Facebook / Line**：在 Footer 的 `.socials` 區塊，將 `href="#"` 換成實際網址。
- **行動版抽屜**：`.drawer__foot` 內也有一組電話與 Email，需同步修改。

## 9. 如何修改 Google Map

目前 `contact.html` 使用示意圖（`.map-embed` 內的 `<img>`）。正式上線請替換為 iframe：

```html
<div class="map-embed">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.9) contrast(.85)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="墨金酒廊位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調，可依需求移除。取得 embed code：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每個 HTML 檔案的 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜品牌名</title>
<meta name="description" content="120–155 字的中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema（`application/ld+json`）中的 `name`、`address`、`telephone`、`url` 也要改成實際資料，
並建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

全站 CTA 分三種：

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、各頁尾段、表單送出 |
| 次 CTA | `.btn` / `.btn--ghost` | Hero 第二顆、區塊尾端 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

修改文案時，直接改 `<span>` 內的文字即可（`<span>` 是為了按鈕 hover 的遮罩效果，不可刪除）。
若要把 CTA 全部指向同一頁（例如外部預約系統），搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-001-luxury-bar\* -DestinationPath downloads\template-001-luxury-bar.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並確認 `zipUrl` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」文字
- [x] 全站選單為繁體中文
- [x] 選單文字與背景對比清楚（骨白 `#efe9dd` / 近黑 `#08070a`）
- [x] 手機漢堡選單固定於最右側，展開為全螢幕
- [x] FAQ accordion 可操作
- [x] 表單假送出有成功提示
- [x] 圖片皆可顯示（Unsplash CDN）
- [x] 每頁都有 title / description / OG / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
