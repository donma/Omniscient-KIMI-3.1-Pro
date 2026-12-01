# Film Studio — 近黑冷灰影像製作樣板

> 全職設計視角 T005 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「片場的時間感」搬進瀏覽器的影像製作公司網站。首屏不是一張大圖，而是八格不規則的影片縮圖牆 —— 每格都有片長、播放鍵與機型標註，像剛打開一顆裝滿素材的硬碟。

設計語言：**Contact Sheet** —— 近黑底、冷灰字、窄體無襯線大寫、掃描線質感、單點警示紅。

## 2. 適合產業

- 影像製作公司、廣告製片公司、MV 製作團隊
- 紀錄片工作室、影展策展單位
- 品牌內部影音部門
- 後期公司（剪接、調光、聲音設計）

不適合：需要明亮親切感的親子或教育產業、大量 SKU 的電商、單人接案的輕量作品集。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Masonry / Portfolio 作品牆 |
| Hero Pattern | `mosaic-cinema-hero`（八格不規則影片牆） |
| Navigation | `transparent-overlay-nav`（手機漢堡固定最右） |
| Content Rhythm | `reel-grid-case-study` |
| 字體 | Barlow Condensed / Oswald（英文大寫標題）、Inter + Noto Sans TC（內文）、IBM Plex Mono（標籤與時間碼） |
| 主色 | `#08080a` 近黑 / `#eceef2` 紙白 / `#d8422f` 警示紅 |
| 簽名區塊 | 八格影片牆、Call Sheet 服務橫列、片尾捲動字幕 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 影片牆首屏、跑馬燈、工作室宣言、三支代表作、服務 Call Sheet、五階段流程、客戶引言、提案表單、片尾字幕 |
| `about.html` | 起源敘事、六個年份轉折、四條工作信念、六位核心成員、兩層樓空間 |
| `services.html` | 五種主要影片 + 四項現場加購 + 五項後期服務 + 三種組合包（共 14 項） |
| `service-detail.html` | 品牌形象影片：12 項規格表、四階段拆解、六題訪談題庫、五個常見誤解 |
| `portfolio.html` | 14 支作品牆（五類篩選）、年度代表作深度區 |
| `reviews.html` | 四項評分、8 則完整回饋、一則長篇客戶信 |
| `faq.html` | 12 題 accordion，分四區（報價檔期／製作修改／授權保密／其他） |
| `booking.html` | 10 欄位提案表單、六條預約規則、檔期現況、交通 |
| `process.html` | 五階段時間軸、逐階段詳解、六個常見延誤、五條交付標準 |
| `blog.html` | 一篇精選 + 六篇列表 + 四個主題索引 |
| `blog-detail.html` | 2,100 字長文（四個 H2、引言、兩張圖說、作者區、相關文章） |
| `contact.html` | 三欄聯絡、表單、地圖示意、三條路線、上樓說明 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `GREYSCALE FILMS` 與 `灰階影像`，替換為客戶品牌（英文與中文各一）。
2. `index.html` 的 `<title>`、`og:title`、JSON-LD 的 `name` 需一併修改。
3. Header 的 `brand__name` / `brand__sub`、Footer 三處品牌區塊需同步。
4. 頁尾版權列 `GREYSCALE FILMS 灰階影像 · 全職設計視角 T005` 請改為客戶資訊。
5. `brand__mark` 內的 SVG 播放機圖示可直接替換成客戶 Logo。

## 6. 如何替換圖片

所有圖片為 Unsplash CDN：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

**A. 直接換 URL**：把 `photo-` 後的 ID 換新圖，保留 `w` 參數控制檔案大小。

**B. 改為本地圖**：下載到 `assets/img/`，`src` 改成 `assets/img/xxx.jpg`。建議尺寸：Hero 影片牆 700px、Case Study 1400px、卡片 900px、頭像 200px。

替換後請同步更新 `alt`（描述畫面內容，不是「圖片」）。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付前請替換為客戶自有攝影、已授權商業圖片或付費圖庫。不得使用競爭對手網站圖片、Google 圖片搜尋結果、有浮水印或需登入的圖片。

完整清單見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 社群

- **電話**：搜尋 `+886225178800`（`tel:` 連結）與 `02 2517 8800`（顯示文字）。
- **Email**：搜尋 `hello@greyscalefilms.tw`、`press@greyscalefilms.tw`。
- **社群**：Footer `.socials` 內三個 `href="#"`，換成 Instagram / Vimeo / YouTube 實際網址。
- **行動版抽屜**：`.drawer__foot` 內另有一組電話、Email、地址，需同步修改。

## 9. 如何修改 Google Map

`contact.html` 目前使用 `.map-embed` 示意圖。正式上線請換成 iframe：

```html
<div class="map-embed">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.92) contrast(.85)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="灰階影像工作室位置"></iframe>
</div>
```

`filter` 是為了讓地圖符合深色調，可依需求移除。取得方式：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每頁 `<head>` 皆有：

```html
<title>頁面名稱｜品牌名・一句話賣點</title>
<meta name="description" content="120–155 字中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

JSON-LD 中的 `name`、`address`、`telephone`、`url` 也要改，建議用 [Rich Results Test](https://search.google.com/test/rich-results) 驗證。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | Hero、各頁尾段、表單送出 |
| 次 CTA | `.btn` | Hero 第二顆、區塊尾端 |
| 強調 CTA | `.btn--rec` | 需要警示紅時的例外用法（本樣板僅保留樣式） |
| 文字連結 | `.link-arrow` | 區塊右側「看更多」 |

按鈕文字必須包在 `<span>` 內（hover 遮罩動畫需要）。若要全部指向同一頁，搜尋 `href="booking.html"` 批次替換。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-005-film-studio\* -DestinationPath downloads\template-005-film-studio.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`，並確認 `zipFile` 路徑正確。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」
- [x] 全站選單為繁體中文（首頁／工作室／服務項目／作品案例／客戶迴響／拍攝日誌／聯絡我們）
- [x] 選單文字與背景對比清楚（紙白 `#eceef2` / 近黑 `#08080a`）
- [x] 手機漢堡固定最右側，可開可關，Esc 與 resize 皆可關閉
- [x] FAQ accordion 可展開（單開模式，`aria-expanded` 同步）
- [x] 表單假送出有成功提示，不實際傳送
- [x] 作品牆分類篩選可用，含即時計數
- [x] 頁尾片尾字幕緩慢上捲，hover 暫停
- [x] 圖片 30 張不重複，全部為 Unsplash CDN
- [x] 每頁都有 title / description / canonical / OG / JSON-LD
- [x] 首頁 h1 唯一
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。