# Night Spa — 霧綠夜色 SPA 樣板

> 全職設計視角 T009 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把「安靜」當成設計元素。首頁是六屏全螢幕場景，每屏只有一張深綠夜間視覺、
一段短句、一個動作；四角的浮動導覽像空間裡的指示燈，而不是網站的選單。

設計語言：**Night Ritual**——近黑綠、霧綠標籤、米白細字、每屏一景。

## 2. 適合產業

- 夜間 SPA、芳療工作室
- 溫泉旅宿、靜心 / 冥想空間
- 療程預約制的高單價服務業
- 睡眠顧問、身心放鬆品牌

不適合：資訊密度高的電商、明亮家庭取向品牌、促銷導向零售。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Fullscreen Visual 沉浸視覺型 |
| Hero Pattern | `fullscreen-quiet-visual`（100svh 滿版單圖） |
| Navigation | `floating-corner-nav`（四角固定 + 全螢幕選單） |
| Content Rhythm | `single-visual-per-screen` |
| 字體 | Marcellus（英文標題）、Noto Serif TC Light、IBM Plex Mono（標籤） |
| 主色 | `#080f0c` 底 / `#7fa38c` 霧綠 / `#eee8dc` 米白 |
| 特色 | 每屏一景、scene rail、時段卡預約、hover 說明圖集 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 六屏沉浸首頁：入口、理念、流程、空間、療程、預約 |
| `about.html` | 從一個失眠的冬天開始、五條信念、不做的事、四位療程師 |
| `services.html` | 三種主療程 + 六種單項 + 時段價格表 + 預約規則 |
| `service-detail.html` | 深夜舒眠 90 分：五步驟時間軸、適合 / 不適合、療程後 |
| `portfolio.html` | 空間圖集（8 張）+ 三種建材、光、隔音實測、六條規則 |
| `reviews.html` | 412 份問卷、評分帶、關鍵詞統計、八則回饋原文 |
| `faq.html` | 14 題：預約、價格、生理期、懷孕、酒後、交通、過夜 |
| `booking.html` | 日期 / 時段卡 / 療程 / 力道 / 備註 + 三步驟說明 |
| `process.html` | 140 分鐘七階段時間軸 + 你需要做什麼 + 療程後 48 小時 |
| `blog.html` | 療癒筆記 8 篇（日期 + 標題 + 摘要 + 閱讀時間） |
| `blog-detail.html` | 〈為什麼苔夜不放音樂〉長文（含環境音實測） |
| `contact.html` | 六格聯絡資訊、地圖示意、三種交通、表單、無障礙說明 |

## 5. 如何修改品牌名稱

1. 搜尋 `苔夜` 與 `Moss & Night` / `Moss &amp; Night`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`HealthAndBeautyBusiness` Schema 的 `name`、
   header `.brand`、menu overlay 的 `.menu-aside`、footer `.f-mark` / `.f-en`。
3. 品牌 icon 是 header 內的 inline SVG（一片葉子），換色請改 `.brand__mark svg` 的 `stroke`。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=1800&q=80`

這套版型**極度依賴圖片的暗部**。替換時請選：

- 深綠、霧氣、夜間、低光源
- 森林底層、苔蘚、蕨類、石與水
- 燭光、亞麻、木質、水面反光

避免：明亮白底、陽光沙灘、高飽和、商業人像、笑臉看鏡頭。
若原始照片偏亮，CSS 的 `filter:brightness(.5)` 會讓它發灰，請直接換圖而不是調 CSS。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 館內實拍（最重要，需與實際空間一致）
- 合作攝影師的空間與療程細節照
- 授權的森林與霧景素材

⚠️ 這套版型的圖片會直接影響「安靜」的可信度。
若用過亮的圖或明顯的商業擺拍，整站的說服力會立刻下降。

## 8. 如何修改 Line / IG / 電話

- 電話：搜尋 `+886228610720` 與 `02 2861 0720`（footer、contact、booking、menu-aside 都有）
- Email：`stay@mossandnight.tw`
- 社群：header 左下 `.corner-list`（目前為 Instagram / Pinterest / Email）
- 選單內的聯絡資訊在 `.menu-aside`，需與 contact 頁同步

## 9. 如何修改 Google Map

`contact.html` 使用 `.map` 搭配示意圖與 `.map__in` 覆蓋文字。正式上線替換為：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(.5) brightness(.55) contrast(1.05)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="苔夜 SPA 位置"></iframe>
</div>
```

深色底建議把 `brightness` 壓到 `.5` 以下，否則地圖會整片發白。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含完整欄位（title / description / canonical / og / twitter）。
首頁 `HealthAndBeautyBusiness` Schema 請更新 `address`、`telephone`、`openingHours`、`priceRange`。
方案頁（`service-detail.html`）使用 `Product` Schema，價格欄位請同步實際定價。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、各頁尾端 |
| 次 CTA | `.btn` | 「看療程項目」、「常見問題」 |
| 文字連結 | `.link` | 區塊內的「閱讀理念」、「走進空間」 |

主 CTA 固定為「預約療程」，全站不通往外部訂房系統。
若客戶使用外部預約（例如 inline / booksy），把 `booking.html` 改成 301 或直接換連結。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-009-night-spa\* `
  -DestinationPath downloads\template-009-night-spa.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並執行 `python data/build_prompts.py` 同步 prompt 索引。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與深底對比清楚（米白 `#eee8dc` / 近黑綠 `#080f0c`）
- [x] 手機選單為全螢幕抽屜，固定在右上
- [x] FAQ accordion 可操作（單一展開）
- [x] 時段卡可選取、已滿時段不可點
- [x] 表單假送出有提示
- [x] 療程頁 hover 有左移與底色變化
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 療程類網站特別需要確認：不得使用醫療療效字眼（排毒、治療、改善症狀），並確認服務項目符合當地法規。
