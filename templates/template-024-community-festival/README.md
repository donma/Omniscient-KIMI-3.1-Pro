# Community Festival — 明亮高彩社區慶典樣板

> 全職設計視角 T024 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「社區慶典」當成設計品做的活動官網。
紙白底、六色硬邊色塊、Archivo Black 粗黑標題、4px 實心陰影，
首屏不是大圖，而是「標題卡 + 黃色日期卡 + 照片 + 三格彩數字」的拼貼。

設計語言：**Block Party**——像一張貼在電線桿上的活動海報被放大成網站。
熱鬧，但有秩序：顏色綁定語意（紅＝主舞台、黃＝草地、藍＝市集、綠＝親子、粉＝光雕、紫＝志工），
不是隨機灑色。

示範品牌：河岸生活節 2026 Riverside Life Fest（台北河濱公園 · 大稻埕碼頭旁 · 免費入場）。

## 2. 適合產業

- 社區慶典、地方生活節、文化祭
- 音樂祭、戶外音樂活動、獨立樂團主辦單位
- 假日市集、手作市集、有機農夫市集
- 城市文化局／區公所的年度活動頁
- 學校校慶、運動會、園遊會（改文案即可）
- 非營利組織的募款園遊會、志工招募活動

不適合：法律／金融／醫療等需要低彩度沉穩感的產業、精品時尚、以商品規格比較為主的電商、長文內容媒體、正式 B2B 企業官網。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Event / Campaign 活動型 |
| Hero Pattern | `festival-color-block-hero`（8:4 標題／日期 + 5:7 照片／數字，12 欄 Grid） |
| Navigation | `top-navigation-chunky`（單層 78px、底部 2.5px 黑線、手機漢堡固定最右） |
| Content Rhythm | `program-map-vendors-join` |
| 字體 | Archivo Black（大標與數字）、Archivo（英文標籤）、Noto Sans TC（中文內文） |
| 主色 | `#fffaf2` 紙白背景 / `#ff4d3d` 紅 / `#ffc53d` 黃 / `#1f6dff` 藍 / `#17b978` 綠 / `#ff7bac` 粉 / `#7a5cff` 紫 |
| 特色 | 色塊拼貼首屏、跑馬燈 ticker、六色分區地圖、20 列時段表、FAQ 14 題、志工招募 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 色塊拼貼 Hero（標題卡／黃日期卡＋FREE ENTRY 徽章／照片／三格彩數字）、ticker、六個主題區、黑底數字帶、節目表預覽、**六色分區地圖（簽名）**、四屆歷年、三則回饋、四步流程、三篇文章、CTA band |
| `about.html` | 起源敘事（為什麼晚上沒人）、三條原則、四屆時間軸、六人團隊（含頭像）、河岸承諾對照表（4 列）、CTA |
| `services.html` | 六個節目分類卡、三座舞台介紹（含照片）、週六 10 列時段表、週日 9 列時段表、索票說明三色卡 |
| `service-detail.html` | 落日時段深度頁：為什麼是 17:30、淺堤介紹、三個觀賞位置、當日周邊節目表、索票與注意事項、sticky 側欄四張卡 |
| `portfolio.html` | 六色分區地圖、60 攤名單（tabs 篩選 12 筆）、八個精選攤位（含照片與尖峰時段）、四屆歷年、四張現場照、申請三流程 |
| `reviews.html` | 4.6 分摘要、六項評分長條、8 則完整心得（含星等與頭像）、三則批評與 2026 改善、一則三年連續參加者長文 |
| `faq.html` | 14 題 accordion，四類（索票入場 01–03／攜帶規範 04–07／天候交通安全 08–11／參與其他 12–14），側欄分類索引與快捷連結 |
| `booking.html` | 索票表單（日期 radio + 姓名／人數／Email／手機／節目複選／協助說明／同意條款，共 10 欄位）、索票規則四步、入場流程四步、即時索票狀況側欄 |
| `process.html` | 志工四組別（引導／環保／機動／醫護）、當天 08:00–23:00 十列流程、報名五步驟、福利與要求對照、志工引言、四張現場照 |
| `blog.html` | 1 篇精選大卡 + 6 篇列表 + 電子報 CTA |
| `blog-detail.html` | 約 1,700 字長文（5 個 H2）、2 張圖與圖說、引言、作者區、三篇相關文章、側欄文章資訊與重點摘要 |
| `contact.html` | 會場示意圖（六色 map-board）、四種交通方式卡、無障礙與親子動線、聯絡表單（8 欄位）、五個聯絡窗口表、四張現場照、側欄辦公室資訊 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `河岸生活節 2026` 與 `Riverside Life Fest`，替換為客戶品牌（含中英文）。
2. 每個 HTML 的 `<title>`、`og:title` 與 Schema `name` 需一併修改。
3. Header 與 footer 的 `brand__name`、`brand__sub` 共 24 處（12 頁 × 2）需同步。
4. Drawer 的 `drawer__head`（「Menu · 河岸生活節」）也要改。
5. `brand__mark` 目前是紅底白字「河」——換品牌時建議改成品牌首字或單色方塊記號。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

三種替換方式：

**A. 直接換 URL**：把 `photo-` 後的 ID 換掉，`w` 參數建議保留（Hero 1200–1600、區塊 800–1200、卡片 600–800、頭像 200）。

**B. 改為本地圖**：下載到 `assets/img/`，`src` 改為 `assets/img/your-photo.jpg`。

**C. Hero 裁切**：`index.html` 的 Hero 圖目前用預設 `object-fit:cover` 置中。若新圖主體偏一側，請在 `style.css` 的 `.hero__photo img` 加上 `object-position`。

修改後請確認 `alt` 仍描述新圖內容。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付前請替換為：

- 活動歷年實拍（舞台、攤位、人群、志工）
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

**重要提醒**：

- 團隊頭像與評論頭像皆為示意，正式上線必須換成實際人物照片並取得肖像同意。
- 評論內容為設計示意文案，不可作為真實見證宣傳。
- 27 個不重複 ID、69 個 `<img>` 的完整用途與驗證狀態見 `assets/img/image-sources.md`。

## 8. 如何修改日期、地點與電話

- **日期**：搜尋 `10.17`、`10.18`、`2026-10-17`、`2026-10-18`。需同步修改的位置：
  - `index.html` 的 `.d-big`（大字）與 `.d-sub`（星期與時間）
  - 各頁 `page-head__meta` 與 footer `Visit` 欄
  - 所有 Schema 的 `startDate` / `endDate`
- **地點**：搜尋 `台北河濱公園` 與 `大稻埕`，含 Hero 日期卡、`contact.html` 地圖說明、footer。
- **Email**：搜尋 `hello@riversidelife.example`（drawer、footer、contact 各一組）。
- **電話**：搜尋 `02-2555-0180`（contact 側欄與窗口表）。
- **索票狀況數字**（`booking.html` 側欄「剩 620 張」等）：目前為靜態示意，若無即時系統建議改為「敬請索票」或移除該區塊。

## 9. 如何修改地圖

本樣板**刻意不使用 Google Maps iframe**，而是用 `map-board` 的 CSS Grid 自繪六色分區圖。
理由：活動動線（入口 → 市集 → 舞台 → 光雕）比地理座標更重要，而且 `file://` 直接開也不會壞。

若要改成真實地圖，把 `contact.html` 的 `.map-board` 內容替換為：

```html
<div class="map-board" style="padding:0;overflow:hidden">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="420"
    style="border:0;display:block"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="河岸生活節會場位置"></iframe>
</div>
```

取得 embed code：Google Maps → 分享 → 嵌入地圖。
若保留自繪圖，修改 `.map-zone` 的文字即可（`z-a` 到 `z-i` 對應九個區域）。

## 10. 如何修改 SEO title / description

每個 HTML 的 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜品牌名・一句話賣點</title>
<meta name="description" content="120–155 字中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema 類型對照：

- `index.html` / `about.html` / `services.html` / `portfolio.html` / `booking.html` / `contact.html` → `Event`
- `service-detail.html` → `MusicEvent`（含 `performer`、`offers`）
- `reviews.html` → `Event` + `aggregateRating`
- `faq.html` → `FAQPage`（14 題完整 `mainEntity`）
- `process.html` → `HowTo`（5 步）
- `blog.html` → `Blog` + `blogPost`
- `blog-detail.html` → `BlogPosting`

驗證工具：[Rich Results Test](https://search.google.com/test/rich-results)。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn.btn--red` | header、Hero、CTA band、側欄、表單送出 |
| 次 CTA | `.btn`（黑框白底） | Hero 第二顆、各區塊尾端 |
| 志工 CTA | `.btn.btn--green` | reviews、process、CTA band |
| 交通 CTA | `.btn.btn--blue` | services、contact |
| 票券 CTA | `.btn.btn--yellow` | booking 側欄、portfolio 申請 |
| 文字連結 | `.link-arrow` | 長區塊尾端，統一 `→` 結尾 |

修改文案直接改按鈕文字。若要把索票導向外部系統，搜尋 `href="booking.html"` 批次替換；
但**不建議**在示範站這樣做，會讓 `file://` 預覽失去「表單假送出」的展示效果。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-024-community-festival\* -DestinationPath downloads\template-024-community-festival.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，全部 > 8KB，無「建置中 / 待補 / Coming Soon」
- [x] 每頁 `<title>` / `description` / `og:*` / `canonical` 都存在
- [x] 只有首頁有 `<h1>`，且每頁僅一個
- [x] 所有 `<img>` 有具體中文 `alt`
- [x] 全站選單為繁體中文，無亂碼
- [x] 選單文字與背景對比清楚（紙白 `#fffaf2` / 近黑 `#16120e`），hover 與 active 皆可辨識
- [x] 手機漢堡固定於最右側，展開為全螢幕面板，可開可關（Esc / 點連結 / resize）
- [x] FAQ accordion 可展開（單開、`aria-expanded`、`max-height` 過場）
- [x] 表單假送出有成功提示（`preventDefault`，不真的送出）
- [x] 圖片全部使用 Unsplash CDN，27 個不重複 ID 皆已驗證 200
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 都存在
- [x] `preview.jpg` 存在（1440 寬）
- [x] `hasZip = false`
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420 皆有處理（僅這五個）
- [x] `Event` / `MusicEvent` / `FAQPage` / `HowTo` / `BlogPosting` Schema 已掛載

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-12-02
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、
> 活動法規（大型群聚活動安全管理、噪音管制、場地使用許可）與 SEO 設定。
