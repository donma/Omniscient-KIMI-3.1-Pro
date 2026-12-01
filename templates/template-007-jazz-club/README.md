# Jazz Club — 復古爵士俱樂部樣板

> 全職設計視角 T007 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個 1962 年開業、至今仍只有 60 個座位的爵士俱樂部。網站不模擬「精品酒吧」，而是模擬
**一張貼在暗房牆上的印刷海報**：赭金與米黃紙、雙線框、郵票式小標、大寫窄體字，
加上紙張纖維的噪點。

設計語言：**Late Set**——影片海報首屏、右側垂直邊緣導覽、手貼海報牆、紙本節目單。

## 2. 適合產業

- 爵士俱樂部、Live House、音樂酒吧、Speakeasy
- 復古劇院、黑膠唱片行、老派咖啡酒館
- 獨立音樂廠牌、音樂祭副品牌、藝文展演空間

不適合：需要明亮信任感的醫療/教育/金融、大量 SKU 的電商、親子取向品牌。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | 影音 / 氛圍導向 |
| Hero Pattern | `video-poster-hero` |
| Navigation | `vertical-edge-nav`（右側垂直邊緣，≤900px 改右側漢堡） |
| Content Rhythm | `poster-schedule-lineup` |
| Footer | `poster-stack-footer`（三張海報堆疊 + 外框字） |
| 字體 | Bebas Neue（英文標題）、Yellowtail（手寫）、Noto Serif TC（中文標題）、Inter + Noto Sans TC（內文）、DM Mono（標籤） |
| 主色 | `#131110` 房間 / `#e8ddc5` 紙面 / `#c0893c` 赭金 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 影片海報首屏、跑馬燈、7 張海報牆、本週時刻表、六十四年故事、四位樂手、三種會員、三則評論、訂位表單 |
| `about.html` | 宣言、六段時間軸（1962–2026）、四條信念、四位團隊、數字牆、主理人引言 |
| `services.html` | 六個演出系列卡、三月完整節目表（12 場）、三區票價與權益 |
| `service-detail.html` | 單場「Blue in Green」：樂手雙圖、演出說明、七首曲目、聽前指南、規格表、候補表單 |
| `portfolio.html` | 樂手陣容：篩選器（節奏組/管樂/人聲/弦與鍵盤）、八位駐場、客座輪演、演出紀錄圖輯、樂手申請 |
| `reviews.html` | 會員制度：評分摘要（五條 bar）、三方案比較、八則評論（含一則三星）、會員專訪 |
| `faq.html` | 14 題 accordion（入場 5 / 票價 4 / 交通 5）、側欄快速連結 |
| `booking.html` | 訂位購票：11 欄位表單 + chip 選項、本週席位、票價、取消規則、送出後三步驟 |
| `process.html` | 入場流程：七個環節時間軸、座位區說明、七條現場規則 accordion、簡餐菜單 |
| `blog.html` | 演出回顧：一篇精選 + 九篇列表 |
| `blog-detail.html` | 長文「那一晚，高翊庭停了 11 秒」：五個 H2、引言、圖說、作者區、相關文章 |
| `contact.html` | 表單、聯絡資訊（電話/三個 Email/三種時段）、地圖示意、四種交通方式 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `藍調之夜` 與 `BLUE NOTE 60` / `Blue Note 60`。
2. 需同步修改的位置：
   - 每頁 `<title>`、`meta description`、`og:title`、`og:description`
   - `<script type="application/ld+json">` 內的 `name`
   - `.brandbar__name` / `.brandbar__sub`（右上角品牌 bar）
   - `.foot__word`（頁尾外框字）
   - `.drawer__head`（手機抽屜標題）
3. 若新品牌英文名較長，請調整 `style.css` 中 `.brandbar__name` 的 `letter-spacing`（目前 0.22em）
   與 `.foot__word` 的 `font-size` clamp 值。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式：

**A. 直接換 URL**：把 `photo-` 後的 ID 換掉，保留 `w` 參數（用於效能）。

**B. 改為本地圖**：下載到 `assets/img/`，把 `src` 改成 `assets/img/your-photo.jpg`。
建議尺寸：Hero 2000px、海報 900px、區塊圖 1000–1200px、頭像 200px。

修改後請確認 `alt` 仍描述新圖片內容。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 客戶自有攝影
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

完整清單（含 32 個 ID、用途、狀態）見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群連結

- **電話**：搜尋 `02 2517 6060` 與 `+886225176060`（含 `tel:` 連結）。
- **Email**：
  - `front@bluenote60.tw`（一般聯絡，出現於 drawer、footer、contact）
  - `book@bluenote60.tw`（訂位，出現於 contact）
  - `press@bluenote60.tw`（媒體，出現於 contact）
- **社群**：footer 的 `.socials` 三個 `href="#"`、contact 頁的 `.sidebox` Social 區塊。
- **手機抽屜**：`.drawer__foot` 內另有一組電話與 Email，需同步修改。

## 9. 如何修改 Google Map

`contact.html` 目前使用示意圖（`.map-embed` 內的 `<img>` + 網格 overlay + 定位點）。
正式上線請替換為 iframe：

```html
<div class="map-embed">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) brightness(.55) contrast(1.15) sepia(.2)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="藍調之夜位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調（灰階 + 壓暗 + 微暖），可依需求調整。
取得 embed code：Google Maps → 分享 → 嵌入地圖。

替換後可刪除 `.map-embed__grid` 與 `.map-embed__pin` 兩個元素。

## 10. 如何修改 SEO title / description

每個 HTML 檔案的 `<head>` 都有：

```html
<title>頁面標題｜藍調之夜 BLUE NOTE 60・一句話賣點</title>
<meta name="description" content="120–155 字中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema 中的 `name`、`address`、`telephone`、`url` 也要改成實際資料，
並建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

全站 CTA 分三種：

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | hero、貼底購票條、各頁 CTA band、表單送出 |
| 次 CTA | `.btn` / `.btn--ghost` | hero 第二顆、區塊尾端 |
| 文字連結 | `.link-stamp` | 區塊右側「看更多」 |

修改文案時直接改 `<span>` 內的文字（`<span>` 是 hover 遮罩效果的載體，不可刪除）。
若要把 CTA 全部指向外部售票系統，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-007-jazz-club\* -DestinationPath downloads\template-007-jazz-club.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並確認 `zipUrl` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」文字
- [x] 每頁 `<title>` / description / og:* / canonical 都存在
- [x] 只有首頁有 h1，且只有一個
- [x] 所有 `<img>` 都有具體 `alt`
- [x] 全站選單為繁體中文，無亂碼
- [x] 選單文字對比清楚（骨白 `#eadfc9` / 深棕黑 `#131110`）
- [x] 手機漢堡固定於右上角，可開可關（Esc / 點連結 / resize）
- [x] FAQ accordion 可展開（單開）
- [x] 表單假送出有成功提示
- [x] 圖片 32 個唯一 ID，全部 200
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] 貼底購票條、海報 3D hover、篩選器皆運作
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 都存在
- [x] `preview.jpg` 存在（1440 寬）
- [x] `hasZip = false`
- [x] 與 T001 明顯不同（影片海報 hero / 右側垂直導覽 / 海報牆 / 海報堆疊頁尾）

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。