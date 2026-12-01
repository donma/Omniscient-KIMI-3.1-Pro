# Home Decor — 暖白雜誌式家居選品樣板

> 全職設計視角 T019 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一本可以走進去的空間誌。全站以暖白紙感、直角髮絲線與不對稱編輯網格構成，
首屏是「左 2/3 空間大圖 + 右 1/3 白底主題欄」的雜誌封面，
下方接一本刊物的目次索引，再展開一篇 Home Tour 長文。

設計語言：**Daylight**——先決定光、再決定家具；選物公開價格；不談風格，只談生活。

## 2. 適合產業

- 家居選品店、家具零售、進口家具代理
- 室內設計公司的軟裝部門、空間顧問
- 佈置工作室、租屋改造服務
- 生活風格選品、家飾織品、燈具品牌

不適合：高彩度促銷型電商、大量 SKU 需要購物車的零售、陽剛工業風 B2B。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Magazine 雜誌式首頁 |
| Hero Pattern | `editorial-interior-cover` |
| Navigation | `split-nav-logo-left-links-right`（手機漢堡固定最右側） |
| Content Rhythm | `feature-home-tour-shop-notes` |
| 字體 | Noto Serif TC（中文襯線標題）、Work Sans（英文全大寫小標與數字） |
| 主色 | `#faf7f2` 暖白 / `#23201c` 墨黑 / `#a87b52` 木色 / `#3d5145` 墨綠 |
| 特色 | 編輯封面、目錄索引、Home Tour 長篇、選物清單、四欄目錄頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 期號條、編輯封面、本期目錄（7 條含頁碼）、Home Tour（大圖 + 長文 + 三小圖 + 規格表）、八件選物、空間筆記、服務引言、四則回饋、諮詢 CTA |
| `about.html` | 起源故事、七個年份時間軸、三條選物原則、門市圖輯 5 張、四位夥伴、數字牆 |
| `services.html` | 六大分類、二十四件商品：沙發座椅 4、桌几 3、收納 3、燈具 3、寢具織品 3、小物 4 |
| `service-detail.html` | 亞麻三人沙發：概述、八欄 × 2 規格表、六個月使用紀錄（五階段）、保養五條、試坐與運送、搭配三件 |
| `portfolio.html` | 主打案例 + 九個案例畫廊（可篩選四類）+ 四個共同做法 |
| `reviews.html` | 評分摘要、五項關鍵字統計、十則完整評論（含三則四星、一則三星）、三年回顧長文 |
| `faq.html` | 12 題 accordion：諮詢、單件、交期、運費、拆洗、退換、租屋、工程分工、分期、維修、寵物、價格比較 |
| `booking.html` | 12 欄位預約表單（含 chip 單選與複選）、五張側欄資訊、六條預約須知 |
| `process.html` | 四項服務、六個階段時間軸、我們不做的五件事、費用表（四列）、五條工作標準（六格） |
| `blog.html` | 精選大圖 + 八篇畫廊（可篩選四類，含即時計數）+ 四個分類卡 |
| `blog-detail.html` | 長文六節約 2,100 字、引言、兩張圖與圖說、作者區、三篇相關 |
| `contact.html` | 三欄資訊、空間示意、三種交通方式、表單、三張側欄 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `日光選物` 與 `Daylight Living`，替換為客戶品牌。
2. 每個 HTML 的 `<title>`、`og:title`、Schema 中的 `name` 需一併修改。
3. Header 的 `.nav__logo b`（中文）與 `.nav__logo span`（英文）兩處需同步。
4. 頁尾 `.footer__masthead h2` 也需同步，並確認字數不超過 14 個中文字（會換行）。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結，格式為：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式（任選一種）：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留（效能）。

**B. 改為本地圖**：把圖片下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：封面 1900px 寬（2:1）、Home Tour 1500px（4:3）、選物卡 700px（4:5）、頭像 200px。

替換後請確認 `alt` 文字仍描述新圖片內容（SEO 與無障礙）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有空間攝影（最重要，這是本版型的核心）
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得直接使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / LINE

- **電話**：搜尋 `+886227031180` 與 `02 2703 1180`（含 `tel:` 連結）。
- **Email**：搜尋 `hello@daylightliving.tw`。
- **LINE**：搜尋 `@daylight`，並把 Footer 的 `.footer__index` 中 LINE 連結改為 `https://line.me/R/ti/p/@yourline`。
- **Instagram / Pinterest**：在頁尾 Follow 欄，將 `href="#"` 換成實際網址。
- **行動版抽屜**：`.drawer__foot` 內也有一組電話、Email，需同步修改。

## 9. 如何修改 Google Map

目前 `contact.html` 使用空間示意圖（`.tour__figure` 內的 `<img>`）。正式上線請替換為 iframe：

```html
<div style="aspect-ratio:21/9;overflow:hidden">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:saturate(.8)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="日光選物門市位置"></iframe>
</div>
```

`filter` 是為了讓地圖融入暖白色調，可依需求移除。取得 embed code：Google Maps → 分享 → 嵌入地圖。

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

Schema（`application/ld+json`）中的 `name`、`address`、`telephone`、`url` 也要改成實際資料。
首頁需一併更新 `aggregateRating`（`ratingValue`、`reviewCount`），否則會顯示錯誤評分。
建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

全站 CTA 分四種：

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--dark` | 各頁尾段、表單送出、Header |
| 次 CTA | `.btn--ghost` | 區塊第二顆 |
| 外框 CTA | `.btn` | 區塊內單獨使用 |
| 文字連結 | `.link-line` | 區塊尾端「看更多 / 閱讀全文」 |

若要全站改為單一外部預約系統，搜尋 `href="booking.html"` 批次替換即可。

## 12. 如何修改期號與主題

首頁有兩處「期號」：

1. `.issue-bar__inner`：`Issue 07 — 光與留白`、季節、城市、Vol.。
2. `.cover__issue`：`Theme / 光與留白` 與 `Issue / 07`。

以及 `.cover h1` 的標題與 `.cover__desc` 短文、`.cover__meta` 三列規格。
每半年更新一次即可。改期號時記得同步 `blog.html` 與 `about.html` 內的刊物提及。

## 13. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-019-home-decor\* -DestinationPath downloads\template-019-home-decor.zip -Force
```

打包後將 `template.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 14. 檢查清單

- [x] 12 頁完整，無「建置中」文字，每頁 > 8KB
- [x] 全站選單為繁體中文，7 項主選單、11 項抽屜選單
- [x] 選單文字與背景對比清楚（墨黑 `#23201c` / 暖白 `#faf7f2` ≈ 13:1）
- [x] 手機漢堡固定於最右側，展開為全螢幕抽屜，Esc 可關、點連結自動關
- [x] 搜尋面板可展開收合（點外部與 Esc 可關）
- [x] 作品與文章分類篩選可運作（含即時計數）
- [x] FAQ accordion 可展開（單開、aria-expanded 同步）
- [x] 表單假送出有成功提示與按鈕狀態變化
- [x] 圖片皆可顯示（25 個獨立 Unsplash ID，全部 200）
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] `prefers-reduced-motion` 有處理
- [x] `hasZip = false`

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
