# Pet Clinic — 白綠溫暖寵物診所樣板

> 全職設計視角 T020 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一間**只看犬貓**的動物醫院網站。白底、深綠、圓角膠囊導覽，
頂部與底部各有一條急診時間條，讓「晚上十一點前有人」成為最強的信任訊號。

設計語言：**Care Card**——暖白紙感、深綠文字、蜜桃色預約鈕、紅色只給急診、大量圓角與柔和陰影。

## 2. 適合產業

- 寵物診所、動物醫院（犬貓為主）
- 獸醫專科（外科、內科、牙科、影像）
- 寵物復健、行為門診

不適合：寵物美容與旅館、寵物用品電商、人類醫療診所、需要促銷價格戰的連鎖體系。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Split Trust 專業信任型 |
| Hero Pattern | `pet-friendly-split-hero`（左文右動物照 + 兩張浮動資訊卡） |
| Navigation | `top-navigation-rounded-pill`（白色膠囊容器） |
| Content Rhythm | `care-service-team-story` |
| 字體 | Nunito 800（標題）、Noto Sans TC、JetBrains Mono（數字） |
| 主色 | `#fbf8f2` 暖白 / `#1f4a3a` 深綠 / `#e5a077` 蜜桃（預約） / `#c4452f` 紅（僅急診） |
| 特色 | 上下急診時間條、急診分級表、門診時段表、費用透明 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | Hero + 六門診 + 為什麼慢 + 醫師 + 五步驟 + 急診時間 + 回饋 + 專欄 + CTA |
| `about.html` | 從 18 坪開始、三不政策、診間配置、改過的四件事、五個醫師 |
| `services.html` | 六門診總表 + 內科／外科／牙科 + 皮膚與影像 + 急診分級 + 付款與保險 |
| `service-detail.html` | 牙科與口腔：麻醉理由、術前四項、麻醉五個數字、費用明細 |
| `portfolio.html` | 五位醫師完整卡 + 每週門診時段表 + 他們自己說的話 |
| `reviews.html` | 412 份問卷、五項評分、八則回饋、3 分以下三則與處理 |
| `faq.html` | 16 題：費用、抽血、麻醉、只拿藥、急診收費、貓減壓、停車、後事 |
| `booking.html` | 預約表單（門診／飼主／毛孩／醫師／時段／症狀）+ 三步驟 + 改約政策 |
| `process.html` | 出發前三件事 + 七步驟 + 六個決定 + 回家後狀況表 + 回診 |
| `blog.html` | 專欄六篇（貓／狗／飲食／照護篩選）+ 三個系列 + 編輯政策 |
| `blog-detail.html` | 〈貓不喝水，不是牠任性〉：水分計算表、量測三法、飲水機、何時驗血 |
| `contact.html` | 地址、三種交通 + 無障礙、表單、來訪前須知 |

## 5. 如何修改醫院名稱

1. 搜尋 `毛日子` 與 `FURRY DAYS`、`furrydays`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`VeterinaryCare` Schema 的 `name`、
   品牌區 `.brand__cn` / `.brand__en`（header、drawer、footer 共三處）。
3. 品牌英文在 420 以下會隱藏；若名稱較長，請把 `.brand__cn` 字級調到 `.92rem`。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=1200&q=80`

這套版型要**動物與醫療場景**。替換時請選：

- 狗、貓的自然光照片，眼睛清楚、表情放鬆
- 診間、檢查、量血壓、檢驗室、藥局
- 人物一律為工作狀態（抱動物、檢查、討論）

避免：手術血腥畫面、籠舍擁擠照、打蝴蝶結的沙龍照、純設備無人照。
本套 25 張圖片每一張都已逐一比對實際畫面，alt 文字與影像內容一致。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 醫院自有的院內照與動物照（需飼主同意）
- 醫師個人照（需肖像同意）
- 若使用真實病例照，務必取得飼主書面同意

⚠️ 動物醫院最容易發生的問題是「用別人的病例照」。
正式上線前，每一張動物照都應該是院內實際的動物，或已取得授權的圖庫圖。

## 8. 如何修改電話 / Email / 地址

- 電話：搜尋 `+886227095180` 與 `02 2709 5180`（急診條、drawer、footer、faq、booking、contact、process）
- Email：`hello@furrydays.tw`
- 地址：`復興南路二段 148 巷 6 號 1 樓`（footer、contact、drawer、Schema）
- 經緯度：`25.0330, 121.5436`（contact figcaption 與 Schema 的 `geo`）
- 開業證號：`北市動醫字第 0741 號`（footer `.foot__tag`）

## 9. 如何修改 Google Map

`contact.html` 目前使用 `.figure ar-169` 搭配示意照與座標。正式上線替換為：

```html
<div class="figure ar-169">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:saturate(.75) brightness(1.04)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="毛日子動物醫院位置"></iframe>
</div>
```

淺色底不需要壓暗濾鏡，稍微降飽和即可與暖白底協調。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含 title / description / canonical / og / twitter。
首頁 `VeterinaryCare` Schema 請更新 `address`、`telephone`、`openingHoursSpecification`。
`service-detail.html` 使用 `MedicalProcedure`；`faq.html` 使用 `FAQPage`（記得同步問答內容）。

## 11. 如何修改預約表單

`booking.html` 的表單是**假送出**（`data-fake`），只顯示成功訊息，不會傳送資料。
接後端時：

1. 移除 `data-fake`，改為 `action="你的端點" method="post"`。
2. 保留 `.form-ok` 元素作為成功訊息容器，或改為導向感謝頁。
3. 若使用 Formspree / Netlify Forms，記得加上 `name` 屬性到每個欄位。

## 12. 如何修改門診時間

三處需同步：

1. 首頁 `.estrip`（頂部急診條）與 `.hours__list`（時段表）。
2. 頁尾 `.emergency-bar`（底部急診條）與 `.foot__emg`。
3. `VeterinaryCare` Schema 的 `openingHoursSpecification`。

## 13. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--fill`（深綠）或 `.hdr__cta`（蜜桃） | Hero、各頁尾端、booking |
| 急診 CTA | `.btn--alert`（紅） | services 急診區、process、faq |
| 次 CTA | `.btn`（外框） | 「看醫療服務」、「常見問題」 |
| 深底 CTA | `.btn--fill` 在 `.ctaband` 內會自動變白底綠字 | 各頁底部 |

主 CTA 固定為「預約看診」，通往 `booking.html`。急診一律附電話，不做純表單。

## 14. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-020-pet-clinic\* `
  -DestinationPath downloads\template-020-pet-clinic.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並執行 `python data/build_prompts.py` 同步 prompt 索引。

## 15. 檢查清單

- [x] 12 頁完整，無「建置中」、「內容待補」
- [x] 選單全繁體中文（膠囊七項 + 抽屜十二項）
- [x] 文字與底色對比清楚（`#1c241f` / `#fbf8f2`，深綠按鈕白字）
- [x] 手機漢堡固定最右側，抽屜從右滑入、z-index 高於 header
- [x] 急診紅色僅用於急診相關元素
- [x] FAQ accordion 單一展開，可用鍵盤操作
- [x] 專欄關鍵字篩選可運作，計數會更新
- [x] 表單假送出有提示，必填欄位有驗證
- [x] 表格數字欄等寬對齊，760 以下可橫向捲動
- [x] 每頁 title / description / OG / canonical / JSON-LD
- [x] 25 張圖片全部驗證可載入，alt 與內容相符
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- 全程使用 KIMI K3.1 Pro 完成
- Date: 2026-03-02
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 動物醫院請確認：醫療廣告用語符合《獸醫師法》與地方主管機關規定，療效與費用敘述需與實際一致，
> 病例照與飼主回饋需取得書面同意。