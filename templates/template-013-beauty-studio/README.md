# Beauty Studio — 奶茶色柔光美業樣板

> 全職設計視角 T013 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「皮膚的耐心」變成品牌語言的奶茶色美業網站。
全站以奶油白與奶茶色為底、深棕文字、圓角與超柔陰影構成，
再用一個墨綠的 LINE 按鈕作為唯一的高彩點綴。

設計語言：**Mellow**——左右分割、公開價目、手寫紀錄卡、不推銷。

## 2. 適合產業

- 護膚沙龍、日式肌膚管理、做臉工作室
- 美容美體、SPA 舒壓、頭皮養護
- 美甲美睫、小型醫美附設保養部
- 一至四位美容師規模的個人工作室

不適合：大型電商型商品目錄、需要高彩度促銷的連鎖醫美、陽剛或高對比調性的產業。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | 左右分割 Split Layout |
| Hero Pattern | `soft-split-portrait-hero` |
| Navigation | `top-navigation-soft-underline`（手機漢堡固定最右側） |
| Content Rhythm | `split-service-price-booking` |
| 字體 | Playfair Display（英文襯線斜體）、Dancing Script（手寫小標）、Noto Serif TC（中文標題）、Noto Sans TC（內文） |
| 主色 | `#fdfaf6` 奶油白 / `#e8ddd0` 奶茶 / `#3a2e26` 深棕 / `#067a3b` LINE 綠 |
| 特色 | 直式人像分割首屏、價目表三欄、手機 accordion、預約三步驟、柔圓雙色頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 分割首屏、三堅持橫條、價目表（四類 13 項）、三療程卡、空間圖文、預約三步驟、三則回饋 + 評分帶、三篇文章、柔色 CTA |
| `about.html` | 起源故事、六個年份時間軸、三條信念、空間圖輯 5 張、四位團隊、數字牆 |
| `services.html` | 臉部四項、身體三項、套票三種、加購價目表（兩類六項） |
| `service-detail.html` | 日式肌膚管理：概述、八欄規格表、九個步驟時間軸、療程前後注意事項、三項相關推薦 |
| `portfolio.html` | 精選圖輯 7 張、八組療程紀錄（可篩選四類）、三種方案說明 |
| `reviews.html` | 評分摘要、五項關鍵字統計條、十則完整評論（含兩則四星）、一則長篇分享 |
| `faq.html` | 12 題 accordion：價格、訂金、敏感肌、孕期、上妝、推銷、退費、指定、週末、交通、男性、與醫美差異 |
| `booking.html` | 12 欄位表單（chip 單選＋複選）、四張側欄資訊卡、六條預約須知 |
| `process.html` | 五階段流程、我們不會做的五件事、五條內部標準（六格）、環境設定與你會拿到什麼 |
| `blog.html` | 一篇精選大圖、七篇列表、四個分類卡 |
| `blog-detail.html` | 長文五節約 1,400 字、引言、圖與圖說、作者區、三篇相關文章 |
| `contact.html` | 三欄聯絡資訊、地圖示意、表單、三種交通方式、三個周邊推薦 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `柔和美學` 與 `Mellow Beauty Studio`，替換為客戶品牌（中英文各一）。
2. 每個 HTML 的 `<title>`、`og:title`、Schema 中的 `name` 需一併修改。
3. Header 與 Footer 的 `.brand__name`、`.brand__sub` 兩處需同步。
4. 若品牌名超過 6 個中文字，請調整 `style.css` 中 `.brand__name` 的 `font-size`（目前 18px）與 `letter-spacing`（0.16em）。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結，格式為：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式（任選一種）：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留（效能）。

**B. 改為本地圖**：把圖片下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：Hero 1200px 寬（直式 4:5）、區塊圖 900–1000px、卡片圖 700px、頭像 200px。

替換後請確認 `alt` 文字仍描述新圖片內容（SEO 與無障礙）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有攝影（療程操作、空間實拍）
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得直接使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改 LINE / IG / 電話

- **電話**：搜尋 `+886227120860` 與 `02 2712 0860`（含 `tel:` 連結）。
- **Email**：搜尋 `hello@mellowbeauty.tw`。
- **LINE**：搜尋 `@mellowbeauty`，並把所有 `href="booking.html"` 的 `.btn--line` 改為 `https://line.me/R/ti/p/@yourline`。
- **Instagram / Facebook**：在 Footer 的 `.socials` 區塊，將 `href="#"` 換成實際網址。
- **行動版抽屜**：`.drawer__foot` 內也有一組電話、Email 與 LINE 按鈕，需同步修改。

## 9. 如何修改 Google Map

目前 `contact.html` 使用示意圖（`.map` 內的 `<img>` 與 `.map__pin`）。正式上線請替換為 iframe：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:saturate(.75) brightness(1.03)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="柔和美學位置"></iframe>
</div>
```

`filter` 是為了讓地圖融入奶茶色調，可依需求移除。取得 embed code：Google Maps → 分享 → 嵌入地圖。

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
| 主 CTA（LINE） | `.btn--line` | Hero、各頁尾段、表單送出、Header |
| 次 CTA（電話） | `.btn` | Hero 第二顆、頁尾段 |
| 柔色 CTA | `.btn--soft` | 療程卡「查看」按鈕 |
| 文字連結 | `.link-soft` | 區塊右側「看更多」 |

若要全站改為單一外部預約系統，搜尋 `href="booking.html"` 批次替換即可。
若要改 CTA 文案，直接改按鈕內的文字節點（含 SVG 圖示請保留）。

## 12. 如何修改價目表

價目表位於 `index.html`（`.ptable`）與 `services.html`（`.ptable`）與 `booking.html`（表單 chip 選項）。

- 每個分類是一個 `.ptable__group`，內含 `.ptable__cat`（分類鈕）與 `.ptable__body`（項目列）。
- 每一列 `.pt-row` 有三欄：`.pt-row__name`、`.pt-row__time`、`.pt-row__price`。
- 手機版 accordion 由 `main.js` 第 4 段控制，**第一組會預設展開**；若要改為預設全收，將 `if (mqMobile.matches && i === 0) setGroup(group, true);` 移除。
- 新增分類時，記得同步 `services.html` 的 `svc-list` 與 `booking.html` 的療程選項。

## 13. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-013-beauty-studio\* -DestinationPath downloads\template-013-beauty-studio.zip -Force
```

打包後將 `template.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 14. 檢查清單

- [x] 12 頁完整，無「建置中」文字，每頁 > 8KB
- [x] 全站選單為繁體中文，7 項主選單、11 項抽屜選單
- [x] 選單文字與背景對比清楚（深棕 `#3a2e26` / 奶油白 `#fdfaf6` ≈ 11:1）
- [x] 手機漢堡固定於最右側，展開為右滑面板，Esc 可關、點連結自動關、點遮罩可關
- [x] 價目表手機版 accordion 可展開（單開）
- [x] FAQ accordion 可展開（單開、aria-expanded 同步）
- [x] 表單假送出有成功提示與按鈕狀態變化
- [x] 作品頁分類篩選可運作
- [x] 圖片皆可顯示（27 個 Unsplash ID，全部 200）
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
