# Cyber Security — 深藍黑網格資安公司樣板

> 全職設計視角 T002 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「資安」當成**工程問題**而非**行銷語言**處理的企業網站。
首屏不是滿版氛圍照，而是左側主張文案 + 右側一張會動的即時威脅監控卡；
全站以數據指標、事件時間軸與可驗收的服務規格建立信任。

設計語言：**Ops Console**——深藍黑底、細網格紋理、薄荷綠信號色、等寬字標籤、
1px 間隙的面板拼接、以及刻意保留的「系統訊息」質感。

## 2. 適合產業

- 資安服務公司（MSSP、SOC 託管、事件應變）
- 企業軟體與雲端 SaaS（資安、觀測性、資料治理）
- IT 顧問與系統整合商
- 科技製造業的資安部門對外形象站
- 政府與關鍵基礎設施的資安服務標案簡報站

不適合：需要溫度與人情味的服務業、以商品照片為主導的電商、活動節慶類型、
需要大量長篇閱讀的媒體或出版社。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Dashboard / Data 信任型 |
| Hero Pattern | `split-console-hero`（左文案 + 右監控卡） |
| Navigation | `top-navigation-utility-bar`（雙層固定：Utility Bar + 主導覽；手機漢堡固定最右） |
| Content Rhythm | `threat-metrics-solution-trust` |
| 字體 | Space Grotesk（英文標題）、JetBrains Mono（標籤 / 數據）、Noto Sans TC（中文） |
| 主色 | `#05080f` 背景 / `#43e3b4` 信號綠 / `#e9f0fd` 冷白 |
| 特色 | 純 CSS/SVG 監控儀表板、事件時間軸、1px 面板拼接網格、終端機風格標籤、四欄密集法務頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | Split console 首屏、合規橫條、四格數據牆 + sparkline、六模組拼接網格、四層架構、**事件處置時間軸（簽名區塊）**、四案例、評分證言、四步流程、三篇文章、CTA band |
| `about.html` | 產品特色頁：起源敘事、六個平台能力、值班介面哲學、十一年五個決定時間軸、四條原則、四位團隊 |
| `services.html` | 解決方案總覽：六模組、18 項服務（含價格與導入期）、11 列規格對照表、三種規模套裝 |
| `service-detail.html` | 零信任架構：為什麼 VPN 不夠、四層架構、規格表、六階段導入、五個誤解、導入前準備、相關方案 |
| `portfolio.html` | 8 個產業案例（可篩選）、四步驟方法論、CTA |
| `reviews.html` | 4.8 分評分摘要、五構面長條、12 則評論卡、一則長篇客戶故事 |
| `faq.html` | 14 題 accordion，分四類（導入期程 / 技術整合 / 計價合約 / 服務水準） |
| `booking.html` | 13 欄位預約表單（產業、規模、方式、日期、模組複選）、Demo 流程說明、預約須知、側欄資訊 |
| `process.html` | 六階段流程詳解（工作項目 / 交付物 / 時間 / 客戶投入人力）、四級事件通報流程表、五條服務標準 |
| `blog.html` | 一篇精選大卡 + 7 篇列表 + 分類篩選 + 白皮書 CTA |
| `blog-detail.html` | 長文約 2,400 字（5 個 H2）、2 張圖與圖說、引言、作者區、相關文章、側欄重點摘要 |
| `contact.html` | 三條聯絡線（業務 / 支援 / 緊急）、留言表單、地圖示意、五種交通方式、來訪提醒 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `VEILGRID` 與 `銳界資安`，替換為客戶品牌（含英文與中文）。
2. 每個 HTML 檔案的 `<title>`、`og:title` 與 Schema 中的 `name` 需一併修改。
3. Header 與 Footer 的 `brand__name`、`brand__sub`（共 24 處）需同步。
4. Drawer 的 `drawer__head`（「Navigation · 銳界資安」）也需修改。
5. 若品牌名較長，請調整 `style.css` 中 `.brand__name` 的 `letter-spacing`（目前 `.2em`）。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式（任選一種）：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留（效能）。

**B. 改為本地圖**：下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：區塊圖 1200px 寬、卡片圖 900px、頭像 200px。

**C. 深色原則**：本樣板挑圖時請選「本來就偏暗」的照片（機房、電路板、夜間介面），
不要用亮底照片再靠 CSS 壓暗，會發灰。

修改後請確認 `alt` 文字仍描述新圖片內容（SEO 與無障礙）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有攝影
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得直接使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單（31 個 ID、47 個 img、用途與檢查狀態）見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **業務電話**：搜尋 `+886277123456` 與 `+886 2 7712 3456`。
- **緊急值班專線**：搜尋 `+886277123457` 與 `+886 2 7712 3457`（僅 contact.html 與 footer）。
- **技術支援**：搜尋 `+886277123458` 與 `+886 2 7712 3458`。
- **Email**：`hello@veilgrid.example`（業務）、`soc@veilgrid.example`（資安事件）、
  `support@veilgrid.example`（技術支援）、`demo@veilgrid.example`（預約）、`zt@veilgrid.example`（零信任方案）。
- **社群**：本樣板未放社群圖示（B2B 資安產業以 LinkedIn / GitHub 為主），
  如需加入請於 `.site-footer` 的 `footer__brand` 下方新增一組 `<a>`。
- **行動版抽屜**：`.drawer__foot` 內另有一組電話與 Email，需同步修改。

## 9. 如何修改地圖

目前 `contact.html` 使用**純 CSS 示意圖**（`.map-block` 內的網格 + 定位點），
優點是完全不依賴外部服務、`file://` 也能正常顯示。

正式上線請替換為 Google Maps iframe：

```html
<div class="map-block">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.92) contrast(.85) saturate(.4)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="銳界資安辦公室位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調（`invert(.92)` 是關鍵），可依需求微調或移除。
取得 embed code：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每個 HTML 檔案的 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜品牌名・一句話賣點</title>
<meta name="description" content="120–155 字的中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
<meta property="og:url" content="https://your-domain.com/page.html">
```

Schema（`application/ld+json`）中的 `name`、`address`、`telephone`、`url` 也要改成實際資料，
並建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

各頁 Schema 類型：
- `index.html` → `Organization`
- `about.html` → `Organization` + `employee`
- `services.html` → `OfferCatalog`
- `service-detail.html` → `Service` + `Offer`
- `portfolio.html` → `CollectionPage`
- `reviews.html` → `Organization` + `aggregateRating` + `review`
- `faq.html` → `FAQPage`
- `booking.html` → `Service` + `ReserveAction`
- `process.html` → `HowTo`
- `blog.html` / `blog-detail.html` → `Blog` / `Article`
- `contact.html` → `Organization` + `contactPoint`

## 11. 如何修改 CTA

全站 CTA 分三種：

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn.btn--solid` | Hero、導覽列、CTA band、側欄、表單送出 |
| 次 CTA | `.btn.btn--ghost` | Hero 第二顆、CTA band 第二顆、區塊尾端 |
| 文字連結 | `.link-arrow` | 每個長區塊尾端「看更多 →」 |

修改文案時直接改按鈕內的文字即可（`.btn` 內的 `<span>` 非必要，可直接改）。
若要把 CTA 全部指向外部預約系統，搜尋 `href="booking.html"` 批次替換。

**首頁 console 的假資料**也在 `index.html` 中，可直接修改：
- KPI 數字：`.console__kpi b` 內的 `18,442` / `3` / `12`
- 折線圖：`<svg>` 內 `<path d="...">` 的座標點
- 事件 feed：`.feed__row` 四列

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-002-cyber-security\* -DestinationPath downloads\template-002-cyber-security.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並確認 `zipUrl` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」文字
- [x] 每頁 `<title>` / `description` / `og:*` / `canonical` 都存在
- [x] 只有首頁有 `<h1>`，且只有一個
- [x] 所有 `<img>` 有具體中文 `alt`（非「圖片」二字）
- [x] 全站選單為繁體中文，無亂碼
- [x] 選單文字與背景對比清楚（冷白 `#e9f0fd` / 深藍黑 `#05080f`），hover 與 active 皆可辨識
- [x] 手機漢堡固定於最右側，展開為全螢幕面板，可開可關（Esc / 點連結 / resize）
- [x] FAQ accordion 可展開（單開、`aria-expanded`、`max-height` 過場）
- [x] 表單假送出有成功提示（`preventDefault`，不真的送出）
- [x] 圖片全部使用 Unsplash CDN，31 個不重複 ID 皆為 200
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 都存在
- [x] `preview.jpg` 存在（1440 寬）
- [x] `hasZip = false`
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420 皆有處理

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。