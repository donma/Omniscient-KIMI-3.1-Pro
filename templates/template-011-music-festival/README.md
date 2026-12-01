# Music Festival — 黑紫舞台音樂祭樣板

> 全職設計視角 T011 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

把音樂祭做成一份**會被衝動買票的海報**。首屏是倒數計時與演出資訊，
導覽做成撕票的票根，全站以近黑底、紫與霓虹綠構成高張力視覺。

設計語言：**Poster Wall**——巨型壓縮字、票根虛線、斜切貼紙、倒數計時。

## 2. 適合產業

- 音樂祭、戶外音樂節、獨立音樂活動
- 大型演唱會、巡演
- 品牌音樂活動、啤酒節、市集型活動
- 夜店主辦的系列派對

不適合：藝廊與博物館、社區型活動、需要安靜氛圍的餐飲與 SPA。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Event / Campaign 活動型 |
| Hero Pattern | `poster-countdown-hero` |
| Navigation | `ticket-stub-nav`（票根造型 + 右側固定購票） |
| Content Rhythm | `lineup-timetable-tickets` |
| 字體 | Anton / Archivo Black（標題）、窄體等寬（標籤） |
| 主色 | `#08060d` 底 / `#6b3fd4` 紫 / `#b6ff3c` 霓虹綠 |
| 特色 | 即時倒數、雙日時間表、票種比較、曲風篩選 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 倒數首屏、陣容摘要、時間表、票種、交通、回饋、購票 CTA |
| `about.html` | 活動起源、四年歷程、策展理念、團隊 |
| `services.html` | 完整 24 組陣容，可依曲風篩選 |
| `service-detail.html` | 單一樂團頁：介紹、曲風、演出時刻、試聽連結 |
| `portfolio.html` | 歷年回顧與舞台設計 |
| `reviews.html` | 樂迷問卷（2,400 份）、四項改善承諾、現場側拍 |
| `faq.html` | 14 題：票務、入場、外食、雨天、年齡、退票、無障礙 |
| `booking.html` | 購票表單與票種選擇 |
| `process.html` | 活動當天流程與入場步驟 |
| `blog.html` | 現場報導專欄（8 篇） |
| `blog-detail.html` | 散場動線分析（含人流密度數據） |
| `contact.html` | 交通、接駁、合作旅館、散場路線 |

## 5. 如何修改品牌名稱

1. 搜尋 `噪域音樂祭` 與 `NOISE FIELD`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`Event` Schema 的 `name`、header `brand`、drawer 標頭、footer `foot__word`。
3. 倒數計時的目标日期在 `assets/js/main.js` 的 `DEADLINE` 常數（或 HTML 的 `data-deadline`）。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=1200&q=80`

這套版型**極度依賴照片的張力**。替換時請選：

- 舞台雷射、彩紙、煙霧、人群剪影
- 樂手特寫、背影、樂器細節
- 高對比、暗部有細節的夜景

避免：明亮日系、白底、奶油色、商業人像。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- 活動現場實拍（主辦自有）
- 樂團授權的宣傳照
- 付費圖庫的演唱會素材

⚠️ **特別注意**：音樂祭網站最容易誤用他團的現場照或樂手照片。
正式上線前務必確認每一張圖的使用權，尤其是可辨識的藝人肖像。

## 8. 如何修改 Line / IG / 電話

- 客服 Email：footer 與 `contact.html`
- 社群：footer `socials` 區塊（目前為 `#`）
- 活動專線：`contact.html` 的 `contact-list`
- 抽屜底部（`.drawer__foot`）另有一組聯絡資訊，需同步

## 9. 如何修改 Google Map

`contact.html` 使用 `.map-embed` 搭配示意圖。正式上線替換為：

```html
<div class="map-embed">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(1) invert(.9) contrast(.9)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="華山 1914 位置"></iframe>
</div>
```

`filter` 讓地圖符合深色調，可依需求調整。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含完整欄位。首頁的 `Event` Schema 請更新：

```json
{
  "startDate": "2026-12-19T11:30:00+08:00",
  "endDate": "2026-12-20T22:30:00+08:00",
  "location": { "@type": "Place", "name": "華山 1914 文創園區", "address": "..." },
  "offers": { "@type": "Offer", "price": "1800", "priceCurrency": "TWD", "url": "..." }
}
```

驗證工具：<https://search.google.com/test/rich-results>

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--violet` | Hero、導覽右側、各區塊尾端 |
| 次 CTA | `.btn--outline` | 「看陣容」、「看 FAQ」 |
| 深色 CTA | `.btn--dark` | 淺色區塊內 |

CTA 文案固定為「立即購票」與「登記通知」兩種。
倒數結束後建議把「立即購票」改為「現場票購買」，並更新 `faq.html` 的票務說明。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。主展示站顯示「ZIP 待打包」且不可點。

```powershell
Compress-Archive -Path templates\template-011-music-festival\* `
  -DestinationPath downloads\template-011-music-festival.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與深底對比清楚（白 `#f4f1ea` / 黑 `#08060d`）
- [x] 手機漢堡固定於右側
- [x] 倒數計時運作
- [x] FAQ accordion 可操作
- [x] 表單假送出有提示
- [x] 圖片 26 張，全部可顯示
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 音樂祭類型特別需要確認藝人肖像與現場照的使用授權。