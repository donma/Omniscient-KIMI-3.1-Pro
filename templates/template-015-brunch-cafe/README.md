# Brunch Cafe — 奶油日光 雜誌式早午餐樣板

> 全職設計視角 T015 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把一間早午餐店編成一本每兩週更新的生活誌。全站以奶油米白紙感為底，
配合報頭式刊頭、期號資訊條、封面壓字首屏與多欄文字流，
讀起來像一份可以拿在手上翻的刊物，而不是一個餐飲網站。

設計語言：**Sunday Paper**——報頭、雙線分隔、首字放大、頁碼目錄、食譜專欄。

## 2. 適合產業

- 早午餐店、Brunch Cafe、All-day Brunch
- 咖啡館、自家烘焙、單品咖啡專門
- 烘焙坊、麵包店、甜點工作室
- 有食譜內容或紙本刊物的餐飲品牌
- 民生社區、巷弄型生活風格小店

不適合：高價精緻餐飲、夜間酒吧、需要線上點餐外送的連鎖品牌、大量 SKU 電商。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Magazine 雜誌式首頁 |
| Hero Pattern | `magazine-cover-hero`（封面壓字，非左右分割） |
| Navigation | `masthead-with-issue-strip`（三層報頭；手機漢堡固定最右） |
| Content Rhythm | `editorial-columns-and-recipes` |
| 字體 | Fraunces（英文襯線／斜體）、Karla（英文無襯線）、Noto Serif TC（中文標題） |
| 主色 | `#faf6ec` 米白 / `#221c14` 深褐 / `#e0a832` 奶油黃 |
| 特色 | 期號資訊條、封面壓字、三欄文字流、本週菜單表、食譜編號步驟、錯落拼貼 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 封面、本期目錄、主編手記（三欄文字流）、本週菜單表、兩則食譜、六格空間拼貼、三則評價、訂位帶 |
| `about.html` | 起源敘事、六個年份時間軸、四條哲學、三位核心團隊 + 兩位夥伴 |
| `services.html` | 完整菜單：早午餐 6 / 蛋料理 5 / 烘焙 6 / 飲品 7，含點餐規則 |
| `service-detail.html` | 招牌酪梨吐司：規格表、七個細節、八版調整紀錄、九分鐘出餐、搭配建議 |
| `portfolio.html` | 14 組空間與餐點攝影 + 四類篩選 + 包場方案表與包含項目 |
| `reviews.html` | 4.8 星摘要、星等分佈圖、一則長評、9 則原文（含 3 星 4 星）與店家回覆 |
| `faq.html` | 12 題 accordion（訂位、時限、低消、寵物、素食、包場、停車、兒童椅、支付、公休、外帶、客製） |
| `booking.html` | 訂位表單（座位偏好 chip + 需求複選）、側欄三盒、七條規則、三種替代方式 |
| `process.html` | 開店前兩個半小時時間軸、點單後十二分鐘五步、為什麼有些要等、廚房五條標準 |
| `blog.html` | 一篇精選 + 9 篇食譜列表（含分類篩選）、三位作者 |
| `blog-detail.html` | 約 1,900 字食譜長文：份量側欄、五步驟、三種失敗、配飲、作者區 |
| `contact.html` | 聯絡三欄、表單、地圖示意、三種交通方式 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `奶油日光` 與 `Butter &amp; Daylight`（注意 HTML 中的 `&amp;`）。
2. 三處刊頭：`.masthead__brand`、`.drawer__top`、`.footer__masthead` 需同步。
3. `<title>`、`og:title`、Schema 的 `name` 也要改。
4. 品牌字變長時，調整 `style.css` 的 `.brand__cn { letter-spacing }` 與 `.brand__en { font-size }`。

## 6. 如何替換圖片

Unsplash CDN 格式：

```text
https://images.unsplash.com/photo-XXXXXXXXXXXXX-XXXXXXXXXXXX?w=1200&q=80
```

- 封面建議 2000px 寬、16:9 比例；區塊圖 700–1200px。
- 封面是壓字設計，**請選下方較暗或有細節的圖片**，否則白色標題會看不清。若不確定，可加深 `style.css` 中 `.cover__frame::after` 的漸層。
- 若換成本地圖，下載至 `assets/img/`，`src` 改為 `assets/img/your-photo.jpg`。

替換後同步更新 `alt`。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付前請替換為客戶自有攝影、已授權商業圖片或付費圖庫。
完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **電話**：搜尋 `+886227480260` 與 `02 2748 0260`（drawer、footer、booking、faq、contact、index 訂位帶）。
- **Email**：搜尋 `hello@butterdaylight.com`。
- **Instagram / Facebook / LINE**：`contact.html` 的 Social 列。

## 9. 如何修改 Google Map

`contact.html` 目前使用示意圖。正式上線請替換為：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;aspect-ratio:21/9;display:block;filter:sepia(.12) saturate(.92)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="奶油日光位置"></iframe>
</div>
```

同時刪除 `.map__pin`。

## 10. 如何修改 SEO title / description

每頁 `<head>` 皆有 title / description / canonical / og:*。

Schema 分佈：首頁與 contact 為 `Restaurant`、services 為 `Menu`、
service-detail 為 `MenuItem`、blog-detail 為 `Article` + `Recipe`、
faq 為 `FAQPage`、process 為 `HowTo`、booking 為 `ReserveAction`。

改版後建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證 Recipe 與 FAQ。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn` | 各頁尾段 |
| 訂位帶 CTA | `.btn--butter` | 首頁深色訂位帶 |
| 次 CTA | `.btn--line` | 區塊第二顆 |
| 文字連結 | `.link-ink` | 區塊尾端「看更多」 |

若要把訂位全部導向外部系統（如 inline 訂位服務），搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

`hasZip: false`。若要打包：

```powershell
Compress-Archive -Path templates\template-015-brunch-cafe\* -DestinationPath downloads\template-015-brunch-cafe.zip -Force
```

打包後將 `template.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」
- [x] 每頁 title / description / OG / canonical / Schema 齊全
- [x] 每頁僅一個 h1
- [x] 所有 img 皆有具體 alt
- [x] 全站選單繁體中文（首頁 / 品牌故事 / 菜單料理 / 空間環境 / 食譜專欄 / 訂位資訊 / 聯絡我們）
- [x] 選單對比清楚（深褐 `#221c14` 於米白 `#faf6ec`，hover 奶油黃底線）
- [x] 手機漢堡固定最右，可開可關，Esc 可關
- [x] FAQ accordion 可展開（單開）
- [x] 表單假送出有成功提示
- [x] 圖片 20 個獨立 ID、約 60 個 img 節點，全部 HTTP 200
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 皆存在

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。