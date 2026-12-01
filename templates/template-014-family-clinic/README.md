# Family Clinic — 白藍信任家醫診所樣板

> 全職設計視角 T014 · 12 頁完整網站樣板

![預覽](assets/img/preview.jpg)

## 1. 樣板介紹

一個把「認識你很久」當成核心價值的家醫診所網站。
頂部有一條永遠可見的掛號條（今日時段 + 候診分鐘 + 電話 + 線上掛號），
首屏是左文右實拍的分割結構，右側照片上疊一張「本週看診時間」浮動卡。

設計語言：**Quiet Care**——白底、醫療藍、淡薄荷綠輔色、圓角卡片、
以及刻意保留的「不確定該看哪一科」導引區塊。

## 2. 適合產業

- 家庭醫學科診所、一般內兒科診所
- 慢性病照護診所（糖尿病共照、三高門診）
- 健康檢查中心、預防醫學診所
- 小兒科、婦產科、耳鼻喉科等單科診所
- 牙醫診所、中醫診所（替換科別即可）
- 長照機構、居家醫療服務單位

不適合：活動節慶產業、精品時尚、以影像氛圍為主導的品牌、大型醫院（多科別多院區資訊量超出本版型）、純電商。

## 3. 版型說明

| 項目 | 設定 |
|---|---|
| Layout Type | Split Trust 專業信任型 |
| Hero Pattern | `clinic-split-hero`（左文右實拍 + 浮動看診卡） |
| Navigation | `top-navigation-appointment-bar`（雙層：掛號條 + 主導覽；手機漢堡固定最右） |
| Content Rhythm | `symptom-department-doctor-booking` |
| 字體 | Noto Sans TC（中文標題與內文）、Manrope（英文數字與標籤） |
| 主色 | `#f4f8fb` 背景 / `#1a6fb5` 醫療藍 / `#12837f` 薄荷綠輔色 |
| 特色 | 症狀導引六宮格、門診時段表、醫師排班、健保自費對照表、保留負評的評論頁 |

## 4. 12 頁檔案說明

| 檔案 | 內容 |
|---|---|
| `index.html` | Split hero + 浮動看診卡、Quick Access 四格、**症狀導引六宮格（簽名）**、六科別、慢性病 split、四數據、四醫師、**門診時段表（簽名）**、評分與三則回饋、看診四步驟、三篇衛教、CTA band |
| `about.html` | 起源敘事（離開醫學中心）、六個里程碑時間軸、三條理念、四位醫師完整資歷與門診時段、三位護理與藥事團隊 |
| `services.html` | 六個科別卡、健保與自費對照表（10 列）、不確定看哪科的引導與四個情境 |
| `service-detail.html` | 慢性病照護：為什麼 40 分鐘、回診四步驟、八項抽血檢查表、用藥整合做法、生活型態四主題、費用、5 題 FAQ、相關科別 |
| `portfolio.html` | 院內環境 Mosaic（7 張）、九個空間與設備說明（含改動原因）、消毒與感染控制五條 |
| `reviews.html` | 4.9 分摘要、六構面長條、8 則完整回饋、**3 則保留負評與診所回應**、一則十年家庭故事 |
| `faq.html` | 14 題 accordion，分四類（掛號初診 / 費用健保 / 用藥轉診 / 環境權益） |
| `booking.html` | 掛號表單（13 欄位 + 身份 radio + 協助複選）、本週剩餘名額、掛號規則五步驟、急症警示 |
| `process.html` | 看診四步驟、來之前準備五樣、初診複診慢箋對照表（7 列）、看診之後三件事、4 題 FAQ |
| `blog.html` | 1 篇精選 + 7 篇列表 + 內容聲明 |
| `blog-detail.html` | 長文約 1,850 字（5 個 H2）、圖與圖說、引言、作者區、相關文章、側欄重點摘要 |
| `contact.html` | 三種聯絡方式、位置與門診時間、五種交通方式（含無障礙動線）、留言表單、病歷申請 |

## 5. 如何修改品牌名稱

1. 全站搜尋 `安和家醫診所` 與 `Anhe Family Clinic`，替換為客戶品牌。
2. 每個 HTML 檔案的 `<title>`、`og:title` 與 Schema 中的 `name` 需一併修改。
3. Header 與 Footer 的 `brand__name`、`brand__sub`（共 24 處）需同步。
4. Drawer 的 `drawer__head`（「Menu · 安和家醫診所」）也需修改。
5. 診所代號「北市衛醫字第 1060123456 號」在 footer `footer__legal` 中，請改為實際開業執照號碼。

## 6. 如何替換圖片

所有圖片皆為 Unsplash CDN 連結：

```text
https://images.unsplash.com/photo-XXXXXXXX?w=1200&q=80
```

替換方式（任選一種）：

**A. 直接換 URL**：把 `photo-` 後的 ID 換成新圖片，`w` 參數建議保留。

**B. 改為本地圖**：下載到 `assets/img/`，將 `src` 改為 `assets/img/your-photo.jpg`。
建議尺寸：Hero 1000–1400px 寬、區塊圖 800–1200px、頭像 200px。

**C. Hero 裁切**：`index.html` 的 Hero 圖使用 `object-position: 32% 34%`，
若新圖主體位置不同，請調整 `style.css` 中 `.hero__photo img` 的 `object-position`。

修改後請確認 `alt` 文字仍描述新圖片內容。

## 7. 圖片來源注意事項

本樣板圖片僅作為**設計示意**。正式交付客戶前，請替換為：

- 診所自有攝影（醫師、環境、設備）
- 已取得授權的商業圖片
- 付費圖庫（Unsplash+ / Pexels / Getty）

**重要提醒**：醫師與病患照片皆為示意。正式上線前必須替換為實際醫師照片並取得肖像使用同意；
病患見證照片建議改用插圖或去識別化處理。
完整清單（20 個 ID、42 個 img、用途與檢查狀態）見 `assets/img/image-sources.md`。

## 8. 如何修改電話 / Email / 掛號條

- **電話**：搜尋 `+886227086688` 與 `02 2708 6688`（含 `tel:` 連結與掛號條、footer、drawer）。
- **Email**：搜尋 `service@anheclinic.example`。
- **掛號條狀態文字**：`index.html` 的 `.apptbar__hours`（「今日看診中 · 晚診至 21:00」）與
  `.apptbar__mid`（「目前候診約 12 分鐘」）。若無即時候診系統，建議改為固定文案或移除中段。
- **掛號條顏色**：`style.css` 中 `.apptbar{ background:var(--blue); }`，改 `--blue` 即可整站同步。
- **行動版抽屜**：`.drawer__foot` 內另有一組電話與大頭按鈕，需同步修改。

## 9. 如何修改地圖

目前 `contact.html` 與 footer 使用**圖片示意**（`.map-block` 與 `.footer__map`），
優點是完全不依賴外部服務、`file://` 也能正常顯示。

正式上線請替換為 Google Maps iframe（`contact.html` 的 `.map-block` 內）：

```html
<div class="map-block">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" height="100%"
    style="border:0;filter:grayscale(.15) contrast(1.02)"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    title="安和家醫診所位置"></iframe>
</div>
```

淺色樣板的地圖**不需要** `invert()`，僅需輕微 `grayscale(.15)` 讓彩色地標不搶戲。
取得 embed code：Google Maps → 分享 → 嵌入地圖。

## 10. 如何修改 SEO title / description

每個 HTML 檔案的 `<head>` 都有以下欄位，逐頁修改：

```html
<title>頁面標題｜品牌名・一句話賣點</title>
<meta name="description" content="120–155 字的中文描述，含主要關鍵字。">
<link rel="canonical" href="https://your-domain.com/page.html">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://your-domain.com/assets/img/og.jpg">
```

Schema 類型：
- `index.html` / `about.html` / `services.html` / `contact.html` → `MedicalClinic`
- `about.html` 另含 `employee`（4 位 `Physician`）
- `service-detail.html` → `MedicalClinic` + `availableService`
- `reviews.html` → `MedicalClinic` + `aggregateRating` + `review`
- `faq.html` → `FAQPage`
- `booking.html` → `MedicalClinic` + `ReserveAction`
- `process.html` → `HowTo`
- `blog.html` / `blog-detail.html` → `Blog` / `Article`（author 用 `Physician`）
- `portfolio.html` → `MedicalClinic` + `amenityFeature`

驗證工具：[Rich Results Test](https://search.google.com/test/rich-results)。

## 11. 如何修改 CTA

| 類型 | class | 出現位置 |
|---|---|---|
| 主 CTA | `.btn.btn--primary` | 掛號條、導覽列、Hero、CTA band、側欄、表單送出 |
| 次 CTA | `.btn.btn--ghost` / `.btn--outline` | Hero 第二顆、CTA band 第二顆 |
| 電話 CTA | `.apptbar__tel` / `<a href="tel:">` | 掛號條、側欄、footer、drawer |
| 文字連結 | `.link-arrow` | 區塊尾端「看更多 →」 |

修改文案時直接改按鈕文字。若要把掛號全部指向外部預約系統，
搜尋 `href="booking.html"` 批次替換為外部網址。
**注意**：掛號條的 `.apptbar__book` 也需一併替換。

## 12. ZIP 尚未打包說明

本樣板 `hasZip: false`，尚未輸出 ZIP。主展示站的 ZIP 按鈕會顯示「ZIP 待打包」並保持 disabled。

若要打包，在專案根目錄執行：

```powershell
Compress-Archive -Path templates\template-014-family-clinic\* -DestinationPath downloads\template-014-family-clinic.zip -Force
```

打包後將 `template.json` 與 `data/templates.json` 的 `hasZip` 改為 `true`。

## 13. 檢查清單

- [x] 12 頁完整，無「建置中 / 待補 / Coming Soon」文字
- [x] 每頁 `<title>` / `description` / `og:*` / `canonical` 都存在
- [x] 只有首頁有 `<h1>`，且只有一個
- [x] 所有 `<img>` 有具體中文 `alt`
- [x] 全站選單為繁體中文，無亂碼
- [x] 選單文字與背景對比清楚（深海軍藍 `#10283e` / 白 `#ffffff`），hover 與 active 皆可辨識
- [x] 手機漢堡固定於最右側，展開為全螢幕面板，可開可關（Esc / 點連結 / resize）
- [x] FAQ accordion 可展開（單開、`aria-expanded`、`max-height` 過場）
- [x] 表單假送出有成功提示（`preventDefault`，不真的送出）
- [x] 圖片全部使用 Unsplash CDN，20 個不重複 ID 皆為 200
- [x] `template.json` / `tags.json` / `prompt.md` / `README.md` / `image-sources.md` 都存在
- [x] `preview.jpg` 存在（1440 寬）
- [x] `hasZip = false`
- [x] RWD 斷點 1240 / 1080 / 900 / 760 / 420 皆有處理
- [x] MedicalClinic / Physician Schema 已掛載

## 生成資訊

本樣板由以下模型輔助產生：

- Model: kimi-k3.1-pro
- Date: 2026-03-01
- Operator: AI-assisted static template generation

> 注意：本樣板為 AI-assisted static website template。正式交付客戶前仍需人工檢查圖片授權、文案、
> 醫療廣告法規遵循、連結與 SEO 設定。