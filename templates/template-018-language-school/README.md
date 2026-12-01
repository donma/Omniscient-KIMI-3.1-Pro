# Language School · Pricing-first 藍黃分級 — 開口說語言 Speak Up

> 全職設計視角 T018 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把價格攤在門口的語言學校網站。首屏不是形象大圖，而是一張可以逐列比較的三方案表（堂數、期程、班級人數、
師資、保證分數、模考、補課、每堂平均）；導覽列右側常駐 A1–C1 分級梯與免費程度測驗入口；
往下第二個區塊就是可以真的玩一遍的四題程度測驗。

設計語言：**Bright Classroom**——純白底、細線分隔、藍色主動、黃色只用來標示「熱門」與「結果」。

## 2. 適合產業

- 語言學校、成人英語補習班
- 檢定補習班（多益、雅思、托福）
- 小班制會話教室、一對一教練
- 有明確程度分級與方案定價的教學機構
- 企業語言訓練、商用英文課程

不適合：兒童美語、留學代辦、純線上課程平台、需要感性氛圍的產業。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Pricing-first 資訊比較版 |
| Hero Pattern | `pricing-table-hero`（9 列 × 3 方案比較表） |
| Navigation | `top-navigation-utility`（右側常駐分級梯與測驗入口，手機漢堡最右） |
| Content Rhythm | `pricing-ladder-test` |
| 字體 | Bricolage Grotesque（英文標題）、DM Mono（標籤與數字）、Noto Sans TC（中文內文） |
| 主色 | `#ffffff` 純白 / `#1d4ed8` 品牌藍 / `#ffc514` 警示黃 |
| 簽名區塊 | 可互動的四題程度測驗 + 貫穿全站的 A1–C1 分級梯 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 方案比較表首屏、課程 Marquee、程度測驗 widget、六門課卡片、本週課表、數字帶、師資四位、評價、FAQ 五題、CTA 表單 |
| `about.html` | 2018 年 12 坪教室起源、四條教學方法、四位核心教師、五個年份 timeline、數字帶 |
| `services.html` | 12 門課完整清單（程度 / 堂數 / 價格）、三方案比較表、單堂與加購價 |
| `service-detail.html` | 多益衝刺班深度拆解：24 週五階段進度、+200 分保證的三個條件、適合與不適合四象限 |
| `portfolio.html` | 11 位學員成果（多益 / 雅思 / 口說 / 商務篩選）、起始→結束分數、整體數據與資料來源說明 |
| `reviews.html` | 4.9 分摘要、五項分項評分（最低是價格價值 4.5）、8 則完整評價含 3 星負評、一篇長訪談、三件未解決的抱怨 |
| `process.html` | 線上 4 題測驗、25 分鐘正式測驗四步流程、A1–C1 六項判定標準、兩種失敗案例、測驗後拿到的四件事 |
| `booking.html` | 完整報名表單（校區 / 方案 / 課程 / 時段 chip）、報名流程四步、學費分期、四段退款辦法、七條規定 |
| `faq.html` | 12 題分三組（程度與課程 / 費用與保證 / 上課規定），每題都是具體數字與條件 |
| `blog.html` | 一篇精選 + 7 篇列表（可分類篩選）+ 電子報訂閱 |
| `blog-detail.html` | 多益閱讀長文（約 1,800 字）、三個解法、兩張圖說、blockquote、作者區、相關文章 |
| `contact.html` | 共用聯絡窗口（電話 / Email / 統編）、表單、地圖示意、兩校區差異、四種交通方式、開放時間 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `開口說語言` 與 `Speak Up`，替換為客戶品牌。
2. 每頁 `<title>`、`og:title`、Schema 的 `name` 需同步（含 `Course` 的 `provider`）。
3. Header／Footer 的 `brand__name`、`brand__sub`、`footer__word` 三處一起改。
4. `footer__word` 放大字（`SPEAK UP`）字數變長時，調整 `.footer__word` 的 `font-size` clamp 上限。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

- **換 URL**：改 `photo-` 後的 ID，保留 `w` 參數。
- **改本地圖**：下載到 `assets/img/`，`src` 改為 `assets/img/xxx.jpg`。建議情境圖 1200px、頭像 200px。
- 換圖後請確認 `alt` 仍描述新畫面（本樣板每張 `alt` 都是具體描述，不是「圖片」）。

## 7. 圖片來源注意事項

本樣板圖片僅為設計示意。正式交付前請替換為客戶自有或授權圖片。
完整清單見 `assets/img/image-sources.md`（29 個唯一 photo-ID，全部取自 `data/image-pool.md`）。

## 8. 如何修改電話 / Email / 分校

- 電話：搜尋 `+886225678800` 與 `02 2567 8800`。
- Email：`hello@speakup.tw`、`corp@speakup.tw`、`press@speakup.tw`。
- 分校地址：footer 的 `footer__col`（Campuses）、`contact.html` 的 `.campus__card`、`booking.html` 的 `b-campus` 選項。
- 統編 `72912345` 在 `contact.html` 的 `.info`。

## 9. 如何修改方案價格

三方案價格出現在四個地方，需同步：

1. `index.html` 首屏 `.ptable`（價格、堂數、保證分數、每堂平均）
2. `services.html` 的 `#pricing` 區塊（同一張表，內容較完整）
3. `booking.html` 的 `#b-plan` 選項與 `.side__box` 學費列表
4. `faq.html` 與 `booking.html` 退款段落的文字敘述

「每堂平均」是手算值，改價格時請一併重算（堂數 × 單價）。

## 10. 如何修改程度測驗題目

題庫在 `assets/js/main.js` 的 `QUIZ` 陣列：

```js
{ q: '題目', opts: ['A','B','C','D'], answer: 1, lv: 'B1' }
```

- `answer` 是正解索引（0 起算）。
- `lv` 是該題對應的等級，僅作標註用；最終等級由答對題數換算（4 題 = C1、3 題 = B2、2 題 = B1、1 題 = A2、0 題 = A1）。
- 首頁與 `process.html` 共用同一份題庫，改一處兩頁同時生效。

## 11. 如何修改分級梯

分級梯是 `data-ladder` + 五個 `.ladder__step`：

```html
<div class="ladder" data-ladder="3" aria-hidden="true">
  <div class="ladder__step"><b>A1</b></div> ...
</div>
```

- `data-ladder` 的數字是「目前達到第幾階」（1–5），對應 `.is-on` 與 `.is-next` 樣式。
- 高度階梯定義在 `style.css` 的 `.ladder__step`（26/32/38/44/50px），`--lg` 變體為 46/56/66/76/86px。
- 測驗完成後 JS 會自動更新所有 `data-ladder` 的數值。

## 12. 如何修改 SEO title / description

每頁 `<head>` 都有：

```html
<title>頁面標題｜開口說語言 Speak Up</title>
<meta name="description" content="100–155 字中文描述，含具體數字。">
<link rel="canonical" href="https://your-domain.com/page.html">
```

Schema 中的 `name`、`url`、`telephone`、`address` 也要改成實際資料。文章頁的 `datePublished` 記得同步。

## 13. 如何修改 CTA / 表單

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--yellow` | 測驗入口、CTA 面板、文章尾段 |
| 次 CTA | `.btn` / `.btn--solid` | 各頁尾段、表單送出 |
| 導覽 CTA | `.nav__test` | 頂部導覽右側分級梯工具 |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

表單皆為 `data-fake`，送出時只顯示成功訊息，不會實際傳送。要接真實表單請移除 `data-fake` 並加上 `action` 與 `method`。

## 14. 檢查清單

- [x] 12 頁完整，無「建置中」文字，每頁 ≥ 12KB
- [x] 全站選單繁體中文 7 項，內頁抽屜 11 項編號
- [x] 手機漢堡在最右側，展開全螢幕抽屜，Esc 可關
- [x] 首屏為方案比較表，非大圖、非左文右圖
- [x] 導覽列常駐 A1–C1 分級梯與免費測驗入口
- [x] 四題程度測驗可互動，結果即時更新分級梯
- [x] FAQ accordion 單開
- [x] 表單假送出有成功提示
- [x] 圖片 29 個唯一 ID、61 個引用，全部來自 image-pool
- [x] 每頁都有 title / description / OG / canonical / Schema
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420。
- [x] `prefers-reduced-motion` 時關閉進場動畫

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
