# Organic Grocery — 奶油米綠蔬果市集樣板

> 全職設計視角 T017 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把「透明」做成設計語言。首屏左文右圖，圖片上貼一張手寫感的標價卡；
往下是四排分類貨架，每一樣都寫產地、農友、採收日與單價。
這不是形象網站，是一份可以查證的帳冊。

設計語言：**Market Ledger**——奶油紙底、鼠尾草綠標籤、番茄紅價格、等寬數字對齊。

## 2. 適合產業

- 有機蔬果店、小農直銷
- 訂閱制生鮮箱、社區支持型農業（CSA）
- 農產電商、產地直送平台
- 食材選物店、共食團

不適合：連鎖超市、餐飲品牌、需要強烈故事性的農場（請用 T021）。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Product Catalog 商品目錄型 |
| Hero Pattern | `produce-basket-hero`（左文右圖 + 標價卡） |
| Navigation | `top-navigation-category-tabs` |
| Content Rhythm | `category-shelf-season-box` |
| 字體 | Archivo 700（標題）、Noto Sans TC、Space Mono（標籤與價格單位） |
| 主色 | `#f5f2e7` 奶油紙 / `#2c4227` 深綠 / `#6f8f5f` 鼠尾草 / `#c35a3a` 番茄紅 |
| 特色 | 產地標價、分類貨架、季節箱訂閱、價格看板、惜食區 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | Hero、到貨 ticker、四排貨架、季節箱、產地、價格看板、惜食、顧客、門市、CTA |
| `about.html` | 從發財車開始、九年五轉折、成本結構表、四條定價原則、四人團隊、包裝統計 |
| `services.html` | 39 樣品項（32 樣列出），分四區 + chips 即時篩選 |
| `service-detail.html` | 高山高麗菜：田區、規格表、三種吃法 |
| `portfolio.html` | 11 個產區、18 位農友、合作年份 / 農法 / 距離 |
| `reviews.html` | 286 份問卷、關鍵詞統計、改了四件事、八則原文 |
| `faq.html` | 14 題：訂閱、暫停、配送範圍、保存、退換、統編、有機 |
| `booking.html` | 箱型 / 頻率 / 配送日 / 地址 / 排除品項 + 右側即時價格 |
| `process.html` | 03:40 出發到 11:00 回店的七站 + 冷鏈溫度表 + 分箱順序 |
| `blog.html` | 產地筆記 8 篇 |
| `blog-detail.html` | 〈梨山的高麗菜，與一個沒有答案的問題〉 |
| `contact.html` | 門市、三種交通、表單、店裡有 / 沒有什麼、附近景點 |

## 5. 如何修改品牌名稱

1. 搜尋 `青禾市集` 與 `Ching Ho Market`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`GroceryStore` Schema 的 `name`、
   header `.brand`、drawer 標頭、footer `.foot__brand`。
3. 品牌 icon 是 inline SVG（一株葉子），三處各一份：header、drawer、footer。
   建議用編輯器的「全部取代」一次改。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=800&q=80`

這套版型的核心是**flatlay 與自然光**。替換時請選：

- 俯拍（flatlay）或木桌、藤籃、紙袋
- 帶土、帶水氣、剛採收的狀態
- 市場貨架、農田遠景、農友工作照

避免：白底去背、深色背景、餐廳擺盤、過度修圖的商業食物攝影。
商品卡是 4:3，主圖建議橫式（1200×900 以上）。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 自家商品的實拍（最重要，顧客會拿照片對照實物）
- 合作農場的田區與農友照（需取得同意）
- 已授權的食材素材

⚠️ 生鮮類網站最容易發生「照片比實物好看」的客訴。
正式上線前，每一樣商品圖都應該與實際出貨的狀態接近，不要用最美的那一顆。

## 8. 如何修改電話 / Email / 地址

- 電話：搜尋 `+886223915580` 與 `02 2391 5580`
  （header 沒有電話，footer、contact、faq、booking 右側、drawer 各一組）
- Email：`hello@chinghomarket.tw`
- 地址：`泰順街 40 巷 12 號`（footer、contact、drawer、Schema 共四處）
- 營業時間：`Tu-Su 08:00-20:00` 同時出現在 Schema 與文字，兩邊都要改

## 9. 如何修改 Google Map

`contact.html` 使用 `.frame--169` 搭配示意圖與 `figcaption` 座標。正式上線替換為：

```html
<div class="frame frame--169">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:sepia(.12) saturate(.92)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="青禾市集門市位置"></iframe>
</div>
```

米白底建議加一點 `sepia`，讓地圖不要太藍。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含 title / description / canonical / og / twitter。
首頁 `GroceryStore` Schema 請更新 `address`、`geo`、`telephone`、`openingHours`、`priceRange`。
單品頁（`service-detail.html`）使用 `Product` Schema，`offers.price` 請同步實際售價。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--fill`（深綠填滿） | Hero、各頁尾端 |
| 強調 CTA | `.btn--tomato` | 季節箱「標準箱」（最深綠卡內） |
| 次 CTA | `.btn`（外框） | 「看本週蔬果」、「常見問題」 |

主 CTA 固定為「訂季節箱」。這套版型刻意不做線上購物車，
因為生鮮需要看實物。若客戶要做電商，建議另開一個子網域，不要改這套。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-017-organic-grocery\* `
  -DestinationPath downloads\template-017-organic-grocery.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並執行 `python data/build_prompts.py` 同步 prompt 索引。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與米白底對比清楚（深綠 `#2c4227` / 奶油 `#f5f2e7`）
- [x] 手機漢堡在右側，抽屜全螢幕
- [x] 商品 chips 篩選可運作、計數會更新
- [x] 季節箱右側價格會隨箱型切換
- [x] FAQ accordion 可操作（單一展開）
- [x] 表單假送出有提示
- [x] 價格數字等寬對齊
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 生鮮類網站請確認：價格、規格、產季與配送範圍必須與實際營運一致，否則容易產生消費爭議。
