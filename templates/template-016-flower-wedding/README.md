# Flower Wedding — 米白花藝婚禮樣板

> 全職設計視角 T016 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把婚禮花藝當成**編輯攝影集**在編排的網站。首屏是瀑布流作品牆，
而非單張主圖；內頁用極細襯線、大量留白與手寫簽名說話。

設計語言：**Pressed Flowers**——米白紙底、細框相紙、藕粉與墨綠、手寫體只用在簽名。

## 2. 適合產業

- 花藝工作室、捧花訂製
- 婚禮企劃、婚顧公司
- 活動佈置、派對設計
- 攝影師個人品牌（浪漫系）

不適合：B2B 科技、明亮高彩親子、需要促銷比較的零售。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Masonry / Portfolio 作品牆 |
| Hero Pattern | `romantic-masonry-hero`（三欄不等高瀑布流） |
| Navigation | `top-navigation-thin-serif` |
| Content Rhythm | `portfolio-package-testimonial` |
| 字體 | Cormorant Garamond（英文襯線）、Noto Serif TC Light、手寫體（簽名用） |
| 主色 | `#f7f2ea` 米白 / `#c9a5a0` 藕粉 / `#3d4a3c` 墨綠 |
| 特色 | 瀑布流首屏、分案型作品牆、方案比較、手寫簽名 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | 瀑布流首屏、品牌簡介、四案型入口、作品牆、三方案、新人推薦、籌備流程、CTA |
| `about.html` | 第一束捧花、十年五個轉折、四條信念、四位團隊、工作室日常 |
| `services.html` | 四種方案比較（價格、包含項目、適合人數）+ 加購價格表 |
| `service-detail.html` | 戶外證婚方案：抗風結構、七個包含部分、過往場地 |
| `portfolio.html` | 四組作品牆（戶外 12／教堂 9／家宴 10／佈置 5），可篩選 |
| `reviews.html` | 8 則新人推薦（含預算超支的負評）、評分摘要、我們改了三件事 |
| `faq.html` | 12 題：檔期、預算、指定花種、雨天、外縣市、付款、同志婚禮 |
| `booking.html` | 諮詢預約：婚期、場地、人數、方案、預算、顏色偏好 |
| `process.html` | 六個月六階段 + 當天八個時間點 |
| `blog.html` | 籌備指南專欄（8 篇） |
| `blog-detail.html` | 台灣四季花材表（春／夏／秋／冬 + 價格現實） |
| `contact.html` | 聯絡資訊、表單、地圖、三種抵達方式 |

## 5. 如何修改品牌名稱

1. 搜尋 `蒔光花事` 與 `Shiguang Floral` / `Shiguang`，替換為客戶品牌。
2. 需同步：`<title>`、`og:title`、`LocalBusiness` Schema 的 `name`、header `.brand`、drawer 標頭、footer `.foot__brand`。
3. 手寫體品牌名在 CSS 變數 `--ff-script`，若客戶沒有手寫字型，建議改用襯線斜體。

## 6. 如何替換圖片

格式：`https://images.unsplash.com/photo-XXXX?w=800&q=80`

這套版型對照片的**色溫與質感**非常敏感。替換時請選：

- 自然光、米白或暖灰色調
- 有底片質感（可帶輕微顆粒）
- 手部特寫、捧花、桌花、場地空景、背影

避免：高飽和、HDR、冷白光、商業擺拍、正面看鏡頭的沙龍照。
否則整站的柔和感會立刻消失。

## 7. 圖片來源注意事項

所有圖片取自 Unsplash，僅作為設計示意。正式交付前請替換為：

- **新人授權的婚禮實拍**（最重要，需取得肖像同意）
- 工作室自有作品照
- 已授權的花藝素材

⚠️ 婚禮類型最容易誤用他人的婚禮照片。正式上線前務必確認每一張圖都取得新人與攝影師的同意。

## 8. 如何修改 Line / IG / 電話

- 電話：搜尋 `+886223456789` 與 `02 2345 6789`
- Email：`hello@shiguangfloral.tw`
- 社群：footer `.foot__soc`（目前為 `#`）
- 抽屜底部 `.drawer__foot` 另有一組資訊需同步

## 9. 如何修改 Google Map

`contact.html` 使用 `.map` + 示意圖。正式上線替換為：

```html
<div class="map">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:sepia(.18) saturate(.9)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="蒔光花事工作室位置"></iframe>
</div>
```

`filter` 讓地圖符合米白色調，可依需求調整。

## 10. 如何修改 SEO title / description

每頁 `<head>` 已含完整欄位。首頁 `LocalBusiness` Schema 請更新 `address`、`geo`、`telephone`、`openingHours`。
服務頁（`service-detail.html`）使用 `Product` Schema，價格欄位請同步實際報價。

## 11. 如何修改 CTA

| 類型 | class | 位置 |
|---|---|---|
| 主 CTA | `.btn--solid` | 各頁 CTA 區塊 |
| 次 CTA | `.btn` | 「看作品」、「看方案」 |
| 粉色 CTA | `.btn--pink` | 特定活動或方案 |

主 CTA 固定為「預約諮詢」。這套版型**刻意不做線上付款**，
因為婚禮花藝需要先溝通再報價。

## 12. ZIP 尚未打包說明

`hasZip: false`，尚未輸出 ZIP。

```powershell
Compress-Archive -Path templates\template-016-flower-wedding\* `
  -DestinationPath downloads\template-016-flower-wedding.zip -Force
```

打包後把 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中」
- [x] 選單全繁體中文
- [x] 文字與米白底對比清楚（墨綠 `#3d4a3c` / 米白 `#f7f2ea`）
- [x] 手機漢堡固定於右側
- [x] FAQ accordion 可操作
- [x] 表單假送出有提示
- [x] 圖片 25 張，全部可顯示
- [x] 每頁 title / description / OG / canonical
- [x] RWD 1240 / 1080 / 900 / 760 / 420

## 生成資訊

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、連結與 SEO 設定。
> 婚禮類型特別需要確認新人肖像與攝影師授權。