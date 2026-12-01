# Art Gallery — 藝廊灰極細字展覽樣板

> 全職設計視角 T012 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「走進展間」搬到瀏覽器上的當代藝廊網站。左側是一條 84px 的固定編號導覽軌（01–07 直排頁碼），右側是一次只放一件作品的灰牆，首屏那個巨大的展間編號大得看不清，卻是你第一眼會注意到的東西。

設計語言：**Wall Label** —— 藝廊灰、極細襯線、編號主導、大留白、細白框與展籤。

## 2. 適合產業

- 當代藝廊、替代空間、實驗展場
- 美術館、文化基金會、藝術村
- 展覽策展公司、藝術顧問
- 攝影中心、版畫工作室、駐地計畫

不適合：需要高彩度促銷感的零售電商、需要情緒大圖的餐飲夜生活、需要密集價格比較的 B2B 服務。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Left Rail Navigation 左側導覽型 |
| Hero Pattern | `rail-amphitheatre-hero`（展間入口：巨大編號 + 單件直式作品） |
| Navigation | `fixed-left-numbered-rail`（手機漢堡固定最右） |
| Content Rhythm | `exhibition-hall-sequence` |
| 字體 | Spectral 200（英文標題）、Noto Serif TC 200（中文標題）、Inter 100–400（數字與內文） |
| 主色 | `#141414` 藝廊灰 / `#f2f0ed` 紙白 / `#a89f92` 暖灰標籤 |
| 簽名區塊 | 左側編號軌、展間編號外框字、展籤卡（label-card）、七欄開館時間表 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 展間入口、四格狀態列、關於藝廊、當期三檔、回顧五檔、八位藝術家、館長宣言、參觀資訊、導覽 CTA |
| `about.html` | 起源敘事、八個年份轉折、四條策展原則、四位館方團隊、八位藝術家、空間規格表 |
| `services.html` | 五個展覽分類、六個年度檔期、四種導覽形式、六條觀展須知 |
| `service-detail.html` | 《臨界風景》個展：藝術家自述、八件作品與展籤、錄像作品、參觀與導覽、三檔延伸 |
| `portfolio.html` | 十六檔展覽牆（五類篩選）、年度代表作《土層剖面》 |
| `reviews.html` | 三項統計、八則觀眾卡片、一張寫滿兩面的長卡片 |
| `faq.html` | 12 題 accordion（參觀基本／展間禮儀／導覽活動／購藏其他） |
| `booking.html` | 8 欄位導覽預約表、四種導覽形式、導覽五段流程、無障礙服務 |
| `process.html` | 七階段總覽、九天佈展逐日、五項維護計畫、五個常見狀況 |
| `blog.html` | 一篇精選 + 六篇列表 + 四位執筆者 |
| `blog-detail.html` | 2,800 字藝評（五個 H2、引言、兩張圖說、作者區、延伸閱讀） |
| `contact.html` | 五列聯絡資訊、地圖示意、三條路線、灰色鐵門位置說明、聯絡表單 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `WHITEBOX GALLERY` 與 `白盒子藝廊`，替換為客戶品牌。
2. `index.html` 的 `<title>`、`og:title`、JSON-LD 的 `name` 需一併修改。
3. 左軌 Logo（`.rail__mark` 內的 SVG 方形線稿）可換成客戶 Logo。
4. 頁尾版權列 `WHITEBOX GALLERY 白盒子藝廊 · 全職設計視角 T012` 改為客戶資訊。
5. 頂部狀態列的 `HALL 01 — 臨界風景` 為當期展名，換展時需同步更新。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

**A. 直接換 URL**：把 `photo-` 後的 ID 換新圖，保留 `w` 參數。

**B. 改為本地圖**：下載到 `assets/img/`，`src` 改成 `assets/img/xxx.jpg`。建議尺寸：首屏主作品 900px、展覽卡 800px、藝術家 700px、文章 1200px。

展場實拍建議保留原始光線，不要後製提亮（會失去展間的暗部層次）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付前請替換為客戶展場實拍或已授權圖片。不得使用其他藝廊網站圖片、有浮水印或需登入的圖片。

完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **電話**：搜尋 `+886225621180`（`tel:` 連結）與 `02 2562 1180`（顯示文字）。
- **Email**：搜尋 `info@whiteboxgallery.tw`、`proposal@whiteboxgallery.tw`、`press@whiteboxgallery.tw`。
- **社群**：左軌 `.rail__soc` 與頁尾 `.foot__soc` 兩處的 `href="#"`，換成實際網址。
- **行動版抽屜**：`.drawer__foot` 內另有一組電話、Email、地址，需同步修改。

## 9. 如何修改 Google Map

`contact.html` 目前使用 `.map` 示意圖。正式上線請換成 iframe：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) brightness(.85) contrast(.95)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="白盒子藝廊位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合藝廊灰色調，可依需求移除。

## 10. 如何修改 SEO title / description

每頁 `<head>` 皆有 title / description / canonical / og:title / og:description / og:image / og:url。JSON-LD 中的 `name`、`address`、`telephone`、`openingHoursSpecification` 也要改成實際資料，建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

展覽換檔時，`service-detail.html` 的 `ExhibitionEvent` schema（`startDate` / `endDate` / `name`）必須同步更新，否則 Google 會顯示過期展期。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、各頁 Coda、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、區塊尾端 |
| 文字連結 | `.link` | 區塊右側「看更多」 |

按鈕文字必須包在 `<span>` 內（hover 遮罩動畫需要）。若要全部指向同一頁，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-012-art-gallery\* -DestinationPath downloads\template-012-art-gallery.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」
- [x] 全站選單為繁體中文（首頁／關於藝廊／當期展覽／展覽回顧／藝術家／參觀資訊／聯絡我們）
- [x] 選單文字與背景對比清楚（紙白 `#f2f0ed` / 藝廊灰 `#141414`）
- [x] 手機漢堡固定最右側，左軌收合，Esc 與 resize 皆可關閉
- [x] FAQ accordion 可展開（單開模式，`aria-expanded` 同步）
- [x] 表單假送出有成功提示，不實際傳送
- [x] 展覽分類篩選可用，含即時計數
- [x] 頁尾七欄開館時間表，當日自動高亮
- [x] 每頁都有 title / description / canonical / OG / JSON-LD
- [x] 首頁 h1 唯一
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420
- [x] 首屏使用 `svh` 而非 `100vh`

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。