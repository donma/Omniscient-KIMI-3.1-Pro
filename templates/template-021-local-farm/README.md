# Local Farm — 麥紙深赭稻田農場樣板

> 全職設計視角 T021 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把農場寫成一本**可以查證的帳**，而不是一支形象影片。單欄長卷軸、章節進度、
每一段都有數字（面積、產量、成本、工時），語氣是一個不浪漫的第三代農夫。

設計語言：**Field Almanac**——麥紙底、深赭、稻黃、巨大空心章節編號、等寬數字表格。

## 2. 適合產業

- 返鄉青年農場、一期作稻田
- 小農品牌、農產直銷
- 食農教育、產地體驗
- 需要「透明」作為信任基礎的食品生產者

不適合：觀光農場、食品電商（請用 T017）、精緻餐飲（T015）。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Storytelling 長卷軸 |
| Hero Pattern | `field-horizon-hero` |
| Navigation | `minimal-top-with-chapter-progress`（頂部 + 2px 進度條 + 百分比） |
| Content Rhythm | `long-scroll-chapters` |
| 字體 | Fraunces（標題）、Noto Serif TC、Noto Sans TC、Courier Prime |
| 主色 | `#f6f1e4` 麥紙 / `#4a3626` 深赭 / `#a9613c` 陶土 / `#c9a961` 稻黃 |
| 特色 | 章節進度條、年度產季表、成本結構、五塊田資料 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 章節索引 + 農場 / 農事 / 農產 / 田區 / 人 五個章節 + 訂購 CTA |
| `about.html` | 阿公的田、父親的工廠、返鄉、第一年賠 38 萬、五塊田怎麼回來、三個人 |
| `services.html` | 米 / 蔬菜 / 蛋與加工品 + 完整價目表（12 個規格） |
| `service-detail.html` | 稻米：一期作的理由、田到米袋六步、兩種米比較、怎麼煮、產量表 |
| `portfolio.html` | 五塊田資料、十二個月地景、一號田特寫、土壤檢測 |
| `reviews.html` | 8 則回饋、6 間用米的店、割稻報名 |
| `faq.html` | 14 題：米何時有、運費、糙米怎麼煮、米長蟲、導覽、有機 |
| `booking.html` | 訂米（checkbox + 即時加總）+ 導覽報名 + 付款說明 |
| `process.html` | 七階段農事 + 成本結構 + 收入結構 + 工作天數 |
| `blog.html` | 田間筆記 8 篇 |
| `blog-detail.html` | 〈一期作的帳，我算了三次〉 |
| `contact.html` | 地址、三種交通、表單、來之前要知道的三件事、附近景點 |

## 5. 如何修改農場名稱

1. 搜尋 `稻埕農場` 與 `Dao Cheng Farm`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`Farm` Schema 的 `name`、
   header `.brand`、drawer 標頭、footer `.foot__brand`。
3. 品牌是純文字（沒有 icon），這套版型的識別靠「中英雙行 + 字距」。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=1200&q=80`

這套版型要**紀錄片感**。替換時請選：

- 自然光、不擺拍、允許雜亂（農具、泥地、舊機器）
- 稻田遠景、育苗盤、翻土、農友工作背影、收成籃
- 至少一張是「正在做某件事」而非「站著看鏡頭」

避免：微笑看鏡頭的商業人像、過度飽和的綠色、空拍觀光風格。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 農場實拍（最重要，田區照片必須與實際地景相符）
- 農友工作照（需取得同意）
- 收成與產品的實拍

⚠️ 農業類網站最容易發生「照片比實際漂亮」的問題。
正式上線前，田景照片建議在同樣季節拍攝，否則客戶來訪會覺得落差很大。

## 8. 如何修改電話 / Email / 地址

- 電話：搜尋 `+88637861240` 與 `037 861 240`（footer、contact、faq、drawer 共四處）
- Email：`hello@daochengfarm.tw`
- 地址：`苑裡鎮山腳里 12 鄰 68 號`（footer、contact、drawer、Schema 共四處）
- 經緯度：`24.4131, 120.6851`（contact 的 figcaption 與 Schema 的 `geo`）

## 9. 如何修改 Google Map

`contact.html` 使用 `.frame--169` 搭配示意圖與座標。正式上線替換為：

```html
<div class="frame frame--169">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:sepia(.16) saturate(.9) contrast(1.02)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="稻埕農場位置"></iframe>
</div>
```

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含 title / description / canonical / og / twitter。
首頁 `Farm` Schema 請更新 `address`、`geo`、`telephone`、`openingHours`、`priceRange`。
稻米頁（`service-detail.html`）使用 `Product` Schema，`offers.price` 請同步售價。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--fill`（深赭填滿） | Hero、各頁尾端 |
| 次 CTA | `.btn`（外框） | 「預約導覽」、「看田區」 |
| 導覽 CTA | `.btn--fill` + `#tour` 錨點 | 首頁 CTA、booking 右側 |

主 CTA 是「訂米」。導覽不收費但要報名，文案用「報名割稻」而非「立即購買」。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-021-local-farm\* `
  -DestinationPath downloads\template-021-local-farm.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並執行 `python data/build_prompts.py` 同步 prompt 索引。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與麥紙底對比清楚（墨 `#2b221a` / 麥紙 `#f6f1e4`）
- [x] 手機漢堡在右側，抽屜用 clip-path 展開
- [x] 章節進度條隨捲動增長
- [x] 訂購表單 checkbox 即時加總
- [x] FAQ accordion 可操作（單一展開）
- [x] 表單假送出有提示
- [x] 年度產季表以 12 個月網格呈現
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 農業類網站請確認：不得使用「有機」、「無毒」等須驗證的字眼，產量與價格必須與實際相符。
