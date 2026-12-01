# AI SaaS · Bento Grid 深色科技 — HALO AI

> 全職設計視角 T006 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個為 AI 工具與 B2B SaaS 設計的深色科技網站。首屏不是「左文右圖」，而是一整面 Bento 網格——
主標題、即時數據、頭像堆疊、整合圖示與一個正在假打字的 AI 指令示範，同時出現在第一屏。

設計語言：**Signal Room**——深空漸層、細網格、等寬字標籤、藍紫光暈，讓產品看起來像基礎設施而不像玩具。

## 2. 適合產業

- AI 工具、AI 助理、Copilot 類產品
- B2B SaaS 平台（協作、專案、客服、知識管理）
- 資料分析與 BI 平台
- 開發者工具、API 服務
- 企業內部數位轉型產品

不適合：餐飲零售、婚禮花藝、親子類高彩度品牌、大量 SKU 電商。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Bento Grid 現代資訊版 |
| Hero Pattern | `bento-grid-hero`（7 格不等尺寸） |
| Navigation | `floating-pill-nav`（膠囊毛玻璃，桌機置中，手機漢堡最右） |
| Content Rhythm | `bento-feature-grid-demo` |
| 字體 | Space Grotesk（英文標題）、JetBrains Mono（標籤 / 數據）、Noto Sans TC（中文） |
| 主色 | `#05060a` 背景 / `#5b8cff` 藍 / `#37e0d0` 青綠 / `#a06bff` 紫 |
| 特色 | AI 假打字動畫、指令實驗室、動態計數、Bento 模組 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | Bento 首屏（7 格）、整合 Marquee、指令實驗室（3 情境）、六模組 Feature Bento、數據帶、三案例、定價預覽、CTA 表單 |
| `about.html` | 起源敘事、五個年份 timeline、四條信念卡、四位團隊照、數字牆 |
| `services.html` | 會議模組深度區塊、12 項功能規格卡、四類整合、三方案與比較表 |
| `service-detail.html` | 會議摘要四段工法（steps）、完整規格表、六個失敗情境、相關模組 |
| `portfolio.html` | 8 個案例（SaaS / 製造 / 零售 / 金融 / 醫療 / 教育 六類篩選）、整體成效 |
| `reviews.html` | 評分摘要 4 格、分項評分與最低分說明、8 則完整評價、長篇訪談、三件被抱怨的事 |
| `faq.html` | 12 題分三組（資安 / 功能 / 定價），FAQPage Schema |
| `booking.html` | 10+ 欄位表單（含 chip 多選）、Demo 內容說明、四步後續流程、預約前 FAQ |
| `process.html` | 四種角色視角、六階段導入 steps、雙軌 timeline、四種失敗樣貌 |
| `blog.html` | 一篇精選大圖 + 7 篇列表 + 3 個可下載資源 |
| `blog-detail.html` | 五節長文（約 2,100 字）、3 張圖說、引言、作者區、延伸閱讀 |
| `contact.html` | 四種直接窗口、表單、地圖示意、交通三卡、回覆時間表 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `HALO` 與 `團隊智慧工作台`，替換為客戶品牌。
2. 每頁 `<title>`、`og:title`、Schema 的 `name` 需同步。
3. Header／Footer 的 `brand__name`、`brand__sub`、`footer__word` 三處要一起改。
4. `footer__word` 字數變長時，調整 `style.css` 中 `.footer__word` 的 `font-size` clamp 上限。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

- **換 URL**：改 `photo-` 後的 ID，保留 `w` 參數。
- **改本地圖**：下載到 `assets/img/`，`src` 改為 `assets/img/xxx.jpg`。建議 Hero 1600px、區塊圖 1000–1200px、頭像 200px。

換圖後請確認 `alt` 仍描述新畫面。

## 7. 圖片來源注意事項

本樣板圖片僅為設計示意。正式交付前請替換為客戶自有或授權圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- 電話：搜尋 `+886277001688` 與 `02 7700 1688`。
- Email：`hello@haloai.tw`、`sales@haloai.tw`、`support@haloai.tw`、`security@haloai.tw`、`press@haloai.tw`。
- 社群：Footer `.socials` 內的 `href="#"`。
- Drawer 底部 `drawer__foot` 也有一組，需同步。

## 9. 如何修改 Google Map

`contact.html` 目前使用示意圖（`.map img`）。上線時替換為 iframe：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:invert(.9) hue-rotate(180deg) saturate(.8)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="HALO AI 辦公室位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調，可依需求移除。

## 10. 如何修改 SEO title / description

每頁 `<head>` 都有：

```html
<title>頁面標題｜HALO AI・一句話賣點</title>
<meta name="description" content="120–155 字中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema 中的 `name`、`url`、`email`、`telephone`、`address` 也要改成實際資料，建議用
[Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、CTA 面板、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、各頁尾段 |
| 膠囊 CTA | `.pill__cta` | 浮動導覽右側 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

要把 CTA 全指向外部預約系統，搜尋 `href="booking.html"` 批次替換即可。

## 12. ZIP 尚未打包說明

`hasZip: false`。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-006-ai-saas\* -DestinationPath downloads\template-006-ai-saas.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」文字
- [x] 全站選單繁體中文 7 項
- [x] 選單文字對比清楚（`#c3cbdd` / `#eef1fa` on `rgba(10,13,22,.62)`）
- [x] 手機漢堡在最右側，展開全螢幕抽屜，Esc 可關
- [x] 首屏為 Bento 網格，非左文右圖
- [x] AI 指令假打字動畫（循環播放，尊重 reduced-motion）
- [x] 指令實驗室三情境可切換
- [x] FAQ accordion 單開
- [x] 表單假送出有成功提示
- [x] 圖片 30 張，全部來自 image-pool
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
