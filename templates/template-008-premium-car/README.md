# Premium Car — 規格表主導的豪華性能車樣板

> 全職設計視角 T008 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「規格表」放在首屏正中央的豪華性能車品牌官網。左側是車款大圖，右側是垂直堆疊的五項規格卡（0-100 km/h、最大馬力、最大扭力、極速、售價），底部一條四格車款切換縮圖列。全站以近黑底、鋼銀字與單一紅點構成，讀起來像一本原廠技術手冊，而不是型錄。

設計語言：**Spec Sheet**——編號、細線、表格、等寬數字、四角 micro-tick。每一個數字都有單位，每一個單位都有出處。

## 2. 適合產業

- 豪華性能車、跑車品牌、超跑經銷
- 電動性能車、高性能休旅
- 原廠認證中古車
- 賽車工程與改裝品牌形象站
- 汽車租賃與企業車隊（調整 CTA 後）

不適合：需要溫暖情感的產業、低單價大量 SKU 電商、以長篇敘事為主的品牌。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Product Catalog 商品目錄型 |
| Hero Pattern | `spec-sheet-hero`（左圖右規格卡 + 底部車款列） |
| Navigation | `two-tier-mega-menu`（util bar + mega panel，手機漢堡最右側） |
| Content Rhythm | `catalog-spec-compare` |
| 字體 | Saira（英文幾何標題）、IBM Plex Mono（單位與數字標籤）、Noto Sans TC（中文） |
| 主色 | `#0a0b0c` 背景 / `#c6ccd4` 鋼銀 / `#e01526` 紅點 |
| 特色 | 規格卡即時切換、八欄索引表、三車型比較表、46 項選配試算、五館 locator 頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 規格表首屏（四款車可切換）、車款索引表、比較表、工程性能 bar、客製選配、四館展示中心、車主評價、試駕預約表單 |
| `about.html` | 1987 起源敘事、六個年份轉折、三條不能妥協的信念、整備中心、五位核心團隊 |
| `services.html` | 12 款編成目錄（車系篩選 + 即時計數）、四項附加服務（認證中古、選配、賽道、到府） |
| `service-detail.html` | GT 3.0 深度規格：引擎／底盤／空力／內裝／量測流程／八項選配／購車前須知，含 sticky 側欄目錄 |
| `portfolio.html` | 12 段車主交車紀錄卡片（可篩選）+ 四項車主專區服務 |
| `reviews.html` | 五項評分條、14 則評論（含 3 則 4 星以下）、三項待改進公開 |
| `faq.html` | 14 題 accordion，分五類，左側分類索引軌 |
| `booking.html` | 試駕預約 12 欄位（含 chip 複選與特殊需求）、三步驟、28.4 公里路線說明、側欄規則 |
| `process.html` | 七階段購車流程（時間／產出）、46 項選配勾選即時試算、四項細節提醒 |
| `blog.html` | 一篇精選技術長文 + 八篇列表 + 分類 chips |
| `blog-detail.html` | 碳纖維車架長文（5 個 H2、3 張圖說、引言、作者卡、相關文章、目錄側欄） |
| `contact.html` | 五館資訊卡（地址／電話／時間／停車／充電）、表單、地圖示意、交通說明 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `VELOCE` 與 `極速汽車`，替換為客戶品牌（英文與中文）。
2. `index.html` 的 `<title>`、`og:title`、Schema 中的 `name` 與 `alternateName` 需一併修改。
3. Header 的 `brand__name`、`brand__sub` 與 Footer 的同一組需同步。
4. 品牌英文名若超過 7 個字母，請調整 `style.css` 中 `.brand__name` 的 `letter-spacing`（目前 0.34em）。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留（效能）。

**B. 改為本地圖**：下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：Hero 1600px 寬、區塊圖 1000–1200px、縮圖 400px。

修改後請確認 `alt` 文字仍描述新圖片內容。首屏的四張車圖需同步更新 `data-model` 屬性（`gt` / `s8` / `x7` / `rs`），否則切換會失效。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有車輛攝影
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得使用競爭對手官網圖片、含車牌或品牌 Logo 的照片、Google 圖片搜尋結果。完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **電話**：搜尋 `+886287916800` 與 `02 8791 6800`（含 `tel:` 連結），另在 Footer locator 有五組各館電話。
- **Email**：搜尋 `drive@velocemotors.tw`、`press@velocemotors.tw`、`service@velocemotors.tw`。
- **社群**：`contact.html` 的「追蹤我們」區塊與 Footer，將 `href="#"` 換成實際網址。
- **行動版抽屜**：`.drawer__foot` 內也有一組電話與 Email，需同步修改。

## 9. 如何修改地圖

`contact.html` 目前使用示意圖（`.map-embed` 內的 `<img>` + 定位 pin）。正式上線請替換為 iframe：

```html
<div class="map-embed">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.92) contrast(.85)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="VELOCE 台北內湖旗艦館位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調，可依需求移除。取得 embed code：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每個 HTML 檔案 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜極速汽車 VELOCE Motors</title>
<meta name="description" content="120–155 字的中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema（`application/ld+json`）中的 `name`、`address`、`telephone`、`url` 也要改成實際資料，並用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

全站 CTA 分三種：

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--red` | 首屏規格卡、選配區尾、各內頁結尾、表單送出 |
| 次 CTA | `.btn` | 首屏第二顆、比較表尾、區塊尾端 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

修改文案時直接改 `<span>` 內的文字。若要全部指向外部預約系統，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-008-premium-car\* -DestinationPath downloads\template-008-premium-car.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，並確認 `zipUrl` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」文字
- [x] 全站選單為繁體中文（首頁／車款目錄／性能規格／客製選配／展示中心／車主專區／預約試駕）
- [x] 選單文字與背景對比清楚（`#f3f5f7` / `#0a0b0c`）
- [x] 手機漢堡選單固定於最右側，展開為右側滑出面板
- [x] Mega menu 可 hover 展開，觸控裝置可點擊展開
- [x] 首屏四款車型切換正常（圖片 + 名稱 + 五項規格即時替換）
- [x] 46 項選配勾選即時試算總額
- [x] FAQ accordion 可操作（單開、aria-expanded）
- [x] 表單假送出有成功提示
- [x] 圖片 25 張以上，全部 Unsplash CDN 可載入
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、規格數據正確性、連結與 SEO 設定。