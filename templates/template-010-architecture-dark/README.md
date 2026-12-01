# Architecture Dark — 混凝土灰案例索引樣板

> 全職設計視角 T010 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

首頁不是形象大圖，而是一份**可以篩選的案例索引表**：編號、名稱、類型、地點、
面積、年份一次列完。左側一條固定索引軌，像建築圖的圖號欄；頁尾像書的版權頁。

設計語言：**Index Card**——近黑底、混凝土灰、冷白細字、鏽紅指示、表格優先。

## 2. 適合產業

- 建築師事務所
- 空間設計、室內設計
- 工程顧問、都市設計
- 需要「用作品說話」的專業服務

不適合：需要情緒與故事性的品牌、明亮家庭取向服務業、電商零售。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Case Study Index 案例索引型 |
| Hero Pattern | `index-list-hero`（可篩選索引表，非大圖） |
| Navigation | `left-rail-index`（左側 86px 固定軌） |
| Content Rhythm | `case-index-detail` |
| 字體 | Archivo 700（標題）、Inter、JetBrains Mono（標籤與數字） |
| 主色 | `#0c0c0d` 底 / `#8a8d92` 混凝土 / `#e8e6e1` 冷白 / `#b4472c` 鏽紅 |
| 特色 | 24 案索引、即時篩選、造價明細、版權頁頁尾 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 索引首屏（24 列 + 篩選）+ 精選三案 + 事務所數字 + 方法 + 筆記 + CTA |
| `about.html` | 從 76 m² 開始、四個固定動作、不接的案子、收費表、六個人、九座獎 |
| `services.html` | 四類服務詳解 + 一覽比較表 + 不提供的服務 |
| `service-detail.html` | 山腰之家：基地、三個決定、材料、造價明細、三個失誤 |
| `portfolio.html` | 圖像版作品牆（6 + 8 + 8 + 4 案） |
| `reviews.html` | 18 位業主、四項評分、八則引言、三個批評、改了四件事 |
| `faq.html` | 14 題：費用、時程、坡地、老屋、預算、只畫圖、掛名、競圖 |
| `booking.html` | 委託詢問（類型 / 基地 / 預算 / 時程）+ 三步驟 |
| `process.html` | 八階段 + 24 個決定 + 交付文件 + 實際時程表 |
| `blog.html` | 圖說筆記 6 篇（圖卡版） |
| `blog-detail.html` | 〈一張圖要改幾次才夠〉（含修改次數統計） |
| `contact.html` | 地址、三種交通、表單、參訪前須知 |

## 5. 如何修改事務所名稱

1. 搜尋 `構築` 與 `CONSTRUCT`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`ProfessionalService` Schema 的 `name`、
   左軌 `.rail__brand` 與 `.rail__foot`、topbar、drawer、footer `.mark` / `.sub`。
3. 左軌品牌是純文字（兩個中文字），換成四個字時請把 `--rail-w` 從 86px 加大到 100px。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=1200&q=80`

這套版型要**建築攝影**。替換時請選：

- 自然光、單點透視、材質清楚（混凝土、木、玻璃、鋼）
- 空景、細部、樓梯、立面、工地
- 人物只用於團隊頁，且必須是工作狀態

避免：過度 HDR、無人機炫技、暖黃濾鏡、商業樣品屋擺拍。
圖片會自動降飽和（`grayscale(.25)`），hover 才回到彩色，這是刻意的。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 事務所自有作品攝影（最重要，且需取得攝影師授權）
- 業主同意的完工照
- 團隊工作照（需取得同事同意）

⚠️ 建築類網站最容易發生「用別人的作品照」的問題。
正式上線前，每一張作品照都必須是本事務所實際完成的案子，否則涉及著作權與專業倫理。

## 8. 如何修改電話 / Email / 地址

- 電話：搜尋 `+886227083320` 與 `02 2708 3320`（drawer、faq、booking、contact、footer 共五處）
- Email：`studio@construct.tw`
- 地址：`仁愛路四段 112 巷 7 號 3 樓`（footer、contact、drawer、Schema 共四處）
- 經緯度：`25.0375, 121.5503`（contact 的 figcaption 與 Schema 的 `geo`）

## 9. 如何修改 Google Map

`contact.html` 使用 `.figure ar-169` 搭配示意圖與座標。正式上線替換為：

```html
<div class="figure ar-169">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(.9) brightness(.7) contrast(1.05)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="構築 CONSTRUCT 事務所位置"></iframe>
</div>
```

深色底一定要用 `grayscale` + `brightness(.7)`，否則地圖會整片發白。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含 title / description / canonical / og / twitter。
首頁 `ProfessionalService` Schema 請更新 `address`、`telephone`、`foundingDate`。
單案頁（`service-detail.html`）使用 `CreativeWork`，可補 `dateCreated` 與 `locationCreated`。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--rust`（鏽紅） | Hero 下方、各頁尾端、booking |
| 次 CTA | `.btn`（外框） | 「看作品」、「看服務項目」 |
| 左軌 CTA | 無（左軌只有導覽） | — |
| topbar CTA | `.btn--sm` | 1080 以下的頂部「詢問」 |

主 CTA 固定為「委託詢問」，通往 `booking.html`。不做「免費估價」這類承諾。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-010-architecture-dark\* `
  -DestinationPath downloads\template-010-architecture-dark.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，
並執行 `python data/build_prompts.py` 同步 prompt 索引。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文（左軌七項）
- [x] 文字與深底對比清楚（冷白 `#e8e6e1` / 近黑 `#0c0c0d`）
- [x] 手機漢堡在右側，抽屜從左滑入
- [x] 案例篩選可運作，計數會更新
- [x] 索引列 hover 有左移與 ↗ 提示
- [x] FAQ accordion 可操作（單一展開）
- [x] 表單假送出有提示
- [x] 造價明細與產量表數字等寬對齊
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 建築類網站請確認：作品照必須為本事務所實際完成之案子，團隊照需取得肖像同意，設計費與時程需與實際報價一致。
