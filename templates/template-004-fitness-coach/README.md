# Fitness Coach — 深色硬光肌力訓練樣板

> 全職設計視角 T004 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「訓練紀錄」當成核心服務的肌力教練官網。全站以近黑底色、單一螢光黃綠高光、
灰階高對比人像與進度條數據構成，讀起來像一本訓練紀錄本，而不是健身房廣告頁。

設計語言：**Hard Light**——單側硬光、鋼構細線、編號與對角紋、進度條，最後以巨型外框字收尾。

## 2. 適合產業

- 私人肌力教練、一對一訓練工作室
- 力量舉 / 健力 / 體態改造
- 銀髮肌力、術後復原訓練
- 運動專項表現訓練
- 小型精品健身房

不適合：大型連鎖健身房、瑜伽 / 皮拉提斯、純線上課表、親子運動、運動用品電商。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Split Trust 專業信任型 |
| Hero Pattern | `portrait-split-hero`（左人像 46% / 右文案 54%） |
| Navigation | `sidebar-sticky-rail`（212px 左側固定軌；≤1080 漢堡最右） |
| Content Rhythm | `problem-method-result-proof` |
| 字體 | Anton（英文巨型）、Archivo（數字 / 英文內文）、Noto Sans TC 900（中文標題）、JetBrains Mono（標籤） |
| 主色 | `#08090a` 背景 / `#d8ff36` 螢光綠 / `#eceef0` 骨白 |
| 簽名區塊 | 首屏三條進度條、成果 Ledger 橫列、巨型外框字頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 人像分割首屏 + 進度條、Ticker、問題四宮格、四步方法、教練三人、成果 Ledger、引言 + 評分帶、三方案、CTA 表單 |
| `about.html` | 起源（一次受傷）、十個年份時間軸、四條信念、六人團隊（含兩位兼任）、數字牆 |
| `services.html` | 12 項完整價目表、含/不含對照、四種瓶頸對應、三方案比較表 |
| `service-detail.html` | 12 週增肌計畫：規格表、適合/不適合、三個 4 週循環、90 分鐘拆解、RPE 對照、飲食配額、六點注意、相關方案 |
| `portfolio.html` | 8 組成果（可篩選）、場館七區圖輯 |
| `reviews.html` | 評分摘要、8 則心得（含 1 則 4 星抱怨）、1,200 字學員長文 |
| `faq.html` | 12 題 accordion + 諮詢前三大常見問題卡 |
| `booking.html` | 9 欄位表單（含 chip 群組）、名額狀態、時段說明、四條預約規則 |
| `process.html` | 六個環節（時間與產出）、開課前四準備、學員五責任、五條服務標準 |
| `blog.html` | 精選大圖 + 6 篇列表（可篩選）+ 電子報訂閱 |
| `blog-detail.html` | 髖鉸鏈四段長文（1,400+ 字）、圖說、引言、作者區、下一篇 |
| `contact.html` | 三欄資訊、地圖示意、四種交通、聯絡表單、五條來訪須知 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `FORGE` 與 `力量訓練`，替換為客戶品牌（英文與中文）。
2. 需同步修改：`index.html` 的 `<title>`、`og:title`、JSON-LD 的 `name` / `alternateName`。
3. Header 內三處：`.rail__mark`、`.rail__cn`、`.topbar__brand`。
4. Footer 兩處：`f-cols` 第一欄的品牌字、`.f-brandmark` 的巨型外框字。
5. 若品牌字數變長，請調整 `style.css` 中 `.f-brandmark` 的 `font-size` clamp 值。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式：

**A. 換 URL**：把 `photo-` 後的 ID 換成新圖，保留 `w` 參數。

**B. 改本地圖**：下載到 `assets/img/`，`src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：Hero 1600px 寬、區塊圖 1000–1200px、頭像 200px。

**重要**：本樣板的圖片在 CSS 中套用 `filter: grayscale()` 與 `contrast()`。
若你換成彩色照片，灰階濾鏡仍會作用；若要保留彩色，請修改對應選擇器的 `filter`。
也請確認 `alt` 文字描述的是新圖片內容。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前請替換為：

- 客戶自有攝影（建議同樣採用單側硬光、深色背景）
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

不得使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改社群 / 電話 / Email

- **電話**：搜尋 `+886225620412`（`tel:` 連結）與 `02 2562 0412`（顯示文字）。
- **Email**：搜尋 `hello@forgestrength.tw`，共出現在 footer、contact、booking 與行動版抽屜。
- **LINE**：搜尋 `@forgestrength`（contact 頁）與 `https://line.me/`（rail 社群連結）。
- **Instagram / YouTube**：在 `.rail__social` 區塊，`href="#"` 換成實際網址。

## 9. 如何修改 Google Map

`contact.html` 目前使用 `.map-embed` 內的示意圖。正式上線請替換為 iframe：

```html
<div class="map-embed" style="position:relative;aspect-ratio:21/9;">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.9) contrast(.85)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="FORGE 力量訓練位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調，可依需求移除或調整。
取得 embed code：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每頁 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜FORGE 力量訓練</title>
<meta name="description" content="120–155 字描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

JSON-LD 中的 `name`、`address`、`telephone`、`url`、`geo` 也要改成實際資料，
並用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。
注意：`faq.html` 的 JSON-LD 有 12 題，修改頁面問答時需同步更新。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--acid` | Hero、CTA Band、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、各頁尾段 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

按鈕的 hover 效果依賴 `.btn::before` 的填充動畫，修改時請保留 `<span>` 之外的結構。
若要把 CTA 全部指向外部預約系統，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP，主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-004-fitness-coach\* -DestinationPath downloads\template-004-fitness-coach.zip -Force
```

打包後將 `template.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」
- [x] 全站選單為繁體中文（7 項主選單 + 11 項抽屜）
- [x] 選單對比清楚：骨白 `#eceef0` / 近黑 `#08090a`，active 為螢光綠底黑字
- [x] 手機漢堡固定最右側，可開可關（Esc / resize / 點連結）
- [x] FAQ accordion 可操作，含 `aria-expanded` 與 `max-height` 過場
- [x] 表單假送出有成功提示，不會真的送出
- [x] 圖片皆可顯示（Unsplash CDN），全部有具體 alt
- [x] 每頁都有 title / description / OG / canonical / JSON-LD
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] `prefers-reduced-motion` 已處理，進度條會直接到位

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。