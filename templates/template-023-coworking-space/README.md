# Coworking Space · Bento 白灰空間 — 格間 GRID & CO.

> 全職設計視角 T023 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個為共享空間與彈性辦公品牌設計的明亮白灰網站。首屏是 Bento 網格：一張空間實照、一塊會變動的即時空位面板、
一張深底方案價卡、一張地圖縮圖與三個數字。捲下去第一件事就是可以切換樓層的**樓層平面圖**。

設計語言：**Open Plan**——紙白底、細線框、柔陰影、單一藍綠，讀起來像一份空間規格書而不是廣告。

## 2. 適合產業

- 共享工作空間、共同工作空間
- 彈性辦公室、商務中心、新創基地
- 工作室群聚空間
- 有日租 / 月租 / 獨立辦公室多方案的工作場所
- 附設活動空間與會議室出租的空間品牌

不適合：高端精品飯店、純住宅租賃、需要深色沉浸的夜間產業。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Bento Grid 現代資訊版 |
| Hero Pattern | `space-bento-hero`（5 格空間 Bento） |
| Navigation | `top-navigation-utility`（右側常駐空位查詢，手機漢堡最右） |
| Content Rhythm | `bento-plans-tour-map` |
| 字體 | Instrument Serif（英文標題）、Manrope（英文內文）、IBM Plex Mono（標籤）、Noto Sans TC（中文） |
| 主色 | `#fbfbf9` 紙白 / `#0d7d74` 藍綠 / `#14181c` 近黑 |
| 簽名區塊 | 可切換三樓層的樓層平面圖（hover 顯示容納人數） |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 空間 Bento 首屏（即時空位 / 方案價 / 地圖 / 數字）、設施 Marquee、樓層平面圖、四方案、空間導覽 7 格、數字帶、會員故事、FAQ 5 題、CTA 表單 |
| `about.html` | 印刷廠改建起源、五個年份 timeline、四條空間原則、四位夥伴、數字牆 |
| `services.html` | 四方案完整價格、12 項服務規格卡、四方案比較表、四項加購 |
| `service-detail.html` | 固定桌位深度拆解：桌子規格表、五項包含、適合與不適合、四步入駐 |
| `portfolio.html` | 10 個空間（樓層篩選）、三個生活角落、兩張長景 |
| `reviews.html` | 評分摘要、四篇長故事（左右交錯）、8 則評價、三件未解決的抱怨 |
| `faq.html` | 12 題分四組（門禁安全 / 網路設備 / 合約費用 / 空間使用） |
| `booking.html` | 完整表單（含 chip 多選）、參觀流程說明、即時狀態側欄、預約前 FAQ |
| `process.html` | 2026 年 3 月活動行事曆、入駐四步驟、第一週五件事、空間五規則 |
| `blog.html` | 一篇精選 + 7 篇列表 + 電子報訂閱 |
| `blog-detail.html` | 椅子採購長文（約 1,900 字）、四個 H2、兩張圖說、成本計算、作者區 |
| `contact.html` | 六個聯絡窗口、表單、地圖示意、四種交通方式、到訪換證流程 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `格間` 與 `GRID &amp; CO.`，替換為客戶品牌。
2. 每頁 `<title>`、`og:title`、Schema 的 `name` 需同步。
3. Header／Footer 的 `brand__name`、`brand__sub`、`footer__word` 三處一起改。
4. `footer__word` 字數變長時，調整 `.footer__word` 的 `font-size` clamp 上限。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

- **換 URL**：改 `photo-` 後的 ID，保留 `w` 參數。
- **改本地圖**：下載到 `assets/img/`，`src` 改為 `assets/img/xxx.jpg`。建議空間圖 1200px、頭像 200px。

換圖後請確認 `alt` 仍描述新畫面。

## 7. 圖片來源注意事項

本樣板圖片僅為設計示意。正式交付前請替換為客戶自有或授權圖片。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- 電話：搜尋 `+886225818800` 與 `02 2581 8800`。
- Email：`hello@gridandco.tw`、`event@gridandco.tw`、`press@gridandco.tw`。
- 社群：Footer `.socials` 內的 `href="#"`。
- Drawer 底部 `drawer__foot` 也有一組，需同步。

## 9. 如何修改平面圖房間

平面圖資料在 `assets/js/main.js` 的 `FLOORS` 物件裡，每個房間是一個陣列：

```js
['房間名稱', 'English Type', 容納人數, 'open|busy', 'kind', 起始欄, 起始列, 寬, 高]
```

- `kind` 可選 `desk` / `meeting` / `studio` / `private` / `lounge` / `phone` / `event` / `cafe`，對應不同底色。
- 起始欄與寬度以 6 欄網格計算，起始列與高度以 58px 為一列。
- 修改後存檔重新整理即可，不需編譯。

## 10. 如何修改即時空位數字

首頁 Hero 與導覽列的數字來自兩處：

- 導覽列：``<b>今日空位 <span data-count="35">35</span> / 96</b>``
- Hero 面板：`data-seat-big` 由 JS 依 `total` 與 `used` 計算，位置在 `main.js` 的「Seat availability」段落。

若要改成串接真實 API，請在 `paint()` 函式中以 fetch 取得即時資料後再更新 DOM。

## 11. 如何修改 SEO title / description

每頁 `<head>` 都有：

```html
<title>頁面標題｜格間 GRID &amp; CO.</title>
<meta name="description" content="120–155 字中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
```

Schema 中的 `name`、`url`、`telephone`、`address`、`geo` 也要改成實際資料。

## 12. 如何修改 CTA / 表單

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、CTA 面板、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、各頁尾段 |
| 導覽 CTA | `.avail` | 頂部導覽右側空位工具 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

表單皆為 `data-fake`，送出時只顯示成功訊息，不會實際傳送。要接真實表單請移除 `data-fake` 並加上 `action` 與 `method`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」文字
- [x] 全站選單繁體中文 7 項
- [x] 選單文字對比清楚（`#2b3238` on `rgba(251,251,249,.86)`）
- [x] 手機漢堡在最右側，展開全螢幕抽屜，Esc 可關
- [x] 首屏為空間 Bento，非左文右圖
- [x] 樓層平面圖可切換三樓層，hover 顯示人數
- [x] 導覽列常駐即時空位小工具
- [x] 即時空位數字會自動微幅變動
- [x] FAQ accordion 單開
- [x] 表單假送出有成功提示
- [x] 圖片 27 張，全部來自 image-pool
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
