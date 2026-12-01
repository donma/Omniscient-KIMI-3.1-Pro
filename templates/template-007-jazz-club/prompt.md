# T007 Jazz Club — AI 生成提示詞（18 章）

> **本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。**
> 它以「1950 年代印刷海報」為視覺語法：影片海報首屏、右側垂直邊緣導覽、手貼的海報牆、
> 條列式節目單與貼底購票條，構成一個被設計過的夜晚，而不是一個被排版過的網站。

---

## 1. 樣板一句話定位

一個 1962 年開業、至今仍只有 60 個座位的復古爵士俱樂部：網站像一張貼在暗房牆上的印刷海報，
用赭金與米黃紙說話，用右側的垂直導覽代替頂部選單，用一張張演出海報代替卡片。

## 2. 適合產業

- 爵士俱樂部、Live House、音樂酒吧、Speakeasy
- 復古劇院、黑膠唱片行、老派咖啡酒館
- 獨立音樂廠牌、音樂祭副品牌、藝文展演空間
- 需要「氛圍 > 資訊」的夜晚型品牌

## 3. 不適合產業

- 需要明亮信任感的醫療、教育、金融產業
- 大量 SKU 的電商（本版型刻意不做購物車）
- 親子取向、需要高彩度活力感的品牌
- 要求「資訊密度優先」的 B2B 網站

## 4. 視覺方向

- **印刷品質感**：全站模擬三色印刷（米黃 `#e8ddc5` / 赭金 `#c0893c` / 墨黑 `#1a1511`），
  照片一律加上 `grayscale + sepia + color` 混色，讓彩度收斂到海報的色域。
- **紙張噪點**：全域 SVG turbulence 顆粒 overlay（`mix-blend-mode: overlay`，opacity 0.30），
  讓深色牆面與米黃紙面都有纖維感。
- **雙線框**：`.frame::before` 內縮 5px 的第二道細線，模擬老式印刷的雙框。
- **郵票般的小標**：`.stamp` 元件（mono 字、寬字距大寫、1px 框），像貼紙一樣貼在區塊角落。
- **大寫窄體字**：英文標題統一使用 Bebas Neue，字距 0.02em、行高 0.86，模擬凸版印刷的壓迫感。
- **手寫體**：Yellowtail 僅用於品牌英文名與一句引言，像海報上的簽名。

## 5. 色彩策略

| 用途 | 色值 | 說明 |
|---|---|---|
| 主背景（房間） | `#131110` | 深棕黑，帶極輕微暖度 |
| 次背景 | `#191614` | 區塊分層 |
| 紙面 | `#e8ddc5` | 米黃，用於海報牆與紙感區塊 |
| 紙面深階 | `#ddcfb0` / `#cbb994` | 紙張漸層與分隔 |
| 主赭金 | `#c0893c` | 線條、編號、CTA、重點 |
| 亮赭金 | `#e2b56e` | hover 與標題強調 |
| 深赭金 | `#8b5f23` | 紙面上的次要文字 |
| 骨白 | `#eadfc9` | 深底上的主文字 |
| 灰褐 | `#b0a48e` | 說明文字 |
| 藍灰 | `#3f5d66` | 極少量環境光暈 |
| 磚紅 | `#9c3a27` | 只用於 Sold Out 印章與 pulse 點 |

**規則**：赭金不可大面積鋪底（除 CTA 按鈕與印章）。深底文字對比 ≥ 4.5:1。紙面區塊文字統一使用 `#1a1511` 或 `#4b4136`。

## 6. 版型策略

- **首屏（video poster）**：全幅舞台照 + 三層遮罩（上下漸層 / 左側加強 / 中央 vignette），
  左上角是品牌小 bar、右上是一個會緩慢旋轉的虛線圓環「播放」按鈕，
  標題為巨型中文襯線 + 手寫英文，右下是「票根」造型的當晚資訊卡。
- **導覽（vertical edge nav）**：固定在右側 84px 寬的欄位，垂直書寫的中文選單、
  每項前有小圓點（active 為實心赭金 + 光暈），底部是一個垂直書寫的「TICKETS」框。
- **區塊節奏（poster-schedule-lineup）**：海報牆（紙面）→ 時刻表（深底）→ 故事（紙面）
  → 樂手（深底）→ 會員（深底微亮）→ 評論（紙面）→ CTA（影像底）。紙面與深底交錯，
  形成翻頁的節奏。
- **海報牆**：12 欄網格，前 3 張各 4 欄（第二張下移 44px），後 4 張各 3 欄（第 5、7 張下移）。
  每張海報有雙線框、電影海報比例（5:4）、日期用 Bebas、藝人名用全大寫、
  票價在虛線下方。hover 時整張卡片 3D 傾斜（跟隨游標）。
- **節目單**：左側 sticky 的場地照，右側是條列式節目（`TUE 03 / 名稱 / 時間`），
  hover 時左移 10px 並出現赭金漸層。
- **頁尾（poster stack）**：三張海報以不同角度堆疊，hover 時像被風吹開。
  下方是巨型外框字 wordmark（透明填色 + 赭金描邊）。
- **貼底購票條**：滾過首屏後從底部滑出，左側 pulse 紅點 + 剩餘席次，右側實心赭金 CTA。

## 7. Hero Pattern

`video-poster-hero`

- 全幅圖片（2000px）+ `grayscale(.45) sepia(.18) brightness(.6)`，模擬 16mm 影片的色偏。
- 圖片以 32 秒週期緩慢 scale + translate（`@keyframes heroPush`），製造「正在播放」的錯覺。
- 三層遮罩：上下漸層、左側 96 度漸層、中央橢圓 vignette。
- H1 為中文襯線（`clamp(52px, 10.6vw, 158px)`），英文手寫體疊在下方、負 margin-top。
- 下方 `hero__sub` 是兩個 Bebas 大寫片語（THE LATE SET / TAIPEI）中間一條細線。
- 底部 grid 2 欄：左邊描述 + 雙 CTA，右邊是「票根」資訊卡（`:before`/`:after` 打孔）。
- 播放按鈕：圓形虛線外環（26s 旋轉）+ 實心播放三角 + 下方 mono 小字「WATCH THE ROOM · 1:48」。

## 8. Navigation Pattern

`vertical-edge-nav`

- 桌機：右側固定 84px 欄位，`position: fixed; top:0; right:0; bottom:0`。
- 頂部是垂直書寫的「LATE SET」；中間是垂直書寫的七項中文選單，
  每項 `display:flex` 讓圓點與文字並排（圓點在上、字往下）；
  底部是垂直書寫的「TICKETS」外框按鈕。
- 選單文字 `writing-mode: vertical-rl`，字距 0.22em，hover 加寬至 0.3em。
- Active 狀態：圓點變實心赭金 + 3px 光暈 + 輕微放大；文字顏色提亮。
- 主內容區所有 `section` 都加上 `padding-right: var(--rail)`，避免被 rail 蓋住。
- **≤900px**：rail 完全隱藏（`--rail: 0`），改為右上角漢堡，展開全螢幕深色抽屜。
- 抽屜：12 個頁面連結（含內頁）、逐項延遲淡入、底部有營業狀態章、電話、Email、地址。

## 9. Content Rhythm

`poster-schedule-lineup`

1. **Hero** — 影片海報（全幅舞台 + 播放按鈕 + 票根卡）
2. **Marquee** — 橫向跑馬燈（Live Jazz Nightly / Two Sets a Night…），hover 暫停
3. **Poster Wall**（紙面）— 本月 7 張演出海報，每張有藝人、日期、票價
4. **Set List** — 本週演出時刻（左 sticky 場地照 + 右條列節目）
5. **Story**（紙面）— 六十四年的房間，三欄數字
6. **Lineup** — 四位駐場樂手（3:4 直式人像）
7. **Membership** — 三種會員方案（單場 / 季票 / 會員桌）
8. **Reviews**（紙面）— 三則觀眾留言卡（米黃紙 + 虛線分隔）
9. **CTA** — 背景影像 + 訂位表單（假送出）

內頁節奏：`page-head`（背景圖 + 巨型標題 + meta 條）→ 內容區塊 → CTA band → footer。

## 10. 圖片風格要求

- 一律偏暗、單一方向光源，模擬舞台聚光燈。
- 人像以側臉、低頭、背影為主，避免正面擺拍與微笑看鏡頭。
- 演出照允許顆粒、輕微失焦與煙霧，但不使用過度 HDR 或霓虹色。
- 全部圖片經過 CSS 統一調色（grayscale + sepia + brightness），即使原圖偏亮也會被壓回紙張色域。
- 禁止：浮水印、可辨識品牌 Logo、明顯的现代 LED 牆、過曝白背景。

## 11. 圖片數量要求

至少 25 張（本樣板實際使用 32 個唯一 ID，使用次數 60+）：

| 類型 | 數量 | 說明 |
|---|---:|---|
| Hero | 5 | index 主圖、各頁 page-head 背景 |
| 演出 / 海報 | 7 | 海報牆 7 張 |
| 空間 / 細節 | 6 | 吧台、座位、簡餐、頁尾堆疊 |
| 人物 | 10 | 樂手 8 + 團隊 4 + 評論頭像 6 |
| 文章配圖 | 8 | blog 列表與長文插圖 |

## 12. 12 頁內容定位

| 頁面 | 定位 | 主要區塊 |
|---|---|---|
| `index.html` | 首頁 | 影片海報、跑馬燈、海報牆（7）、時刻表、故事、樂手、會員、評論、CTA |
| `about.html` | 關於俱樂部 | 宣言、六段時間軸、四條信念、四位團隊、數字牆、引言 |
| `services.html` | 演出節目 | 六個系列卡、三月完整節目表（12 場）、三區票價 |
| `service-detail.html` | 單場演出詳情 | 樂手雙圖、演出說明、七首曲目、聽前指南、規格表、候補表單 |
| `portfolio.html` | 樂手陣容 | 篩選器、八位駐場樂手、客座輪演、演出紀錄圖輯、樂手申請 |
| `reviews.html` | 會員制度 | 評分摘要（五條 bar）、三種方案比較、八則評論、會員專訪 |
| `faq.html` | 常見問題 | 14 題 accordion（分三組）、側欄快速連結 |
| `booking.html` | 訂位購票 | 完整表單（11 欄位 + chips）、本週席位、票價、取消規則、三步驟 |
| `process.html` | 入場流程 | 七個環節時間軸、座位區說明、七條規則 accordion、簡餐菜單 |
| `blog.html` | 演出回顧 | 一篇精選 + 九篇列表 |
| `blog-detail.html` | 專文 | 長文 ≥1400 字（5 個 H2）、引言、圖說、作者區、相關文章 |
| `contact.html` | 聯絡 | 表單、聯絡資訊、地圖示意、四種交通方式 |

## 13. SEO 關鍵字策略

- **主詞**：`台北 爵士俱樂部`、`台北 live house`、`中山區 酒吧`
- **長尾**：`台北 爵士 演出`、`南京東路 爵士酒吧`、`台北 復古酒吧`、`台北 單人酒吧`、`台北 會員制酒吧`
- **每頁 H1 唯一**，H2 承載產業關鍵字（演出節目、樂手陣容、入場流程、訂位購票）。
- **Schema**：
  - 首頁 → `MusicVenue`（含 `openingHoursSpecification`、`geo`、`priceRange`）
  - about → `AboutPage` + `MusicVenue`（含 `foundingDate`）
  - services → `ItemList`（六個系列）
  - service-detail → `MusicEvent`（含 `startDate`、`performer`、`offers`）
  - portfolio → `CollectionPage`
  - reviews → `Product` + `aggregateRating`
  - faq → `FAQPage`（14 題）
  - booking → `ReserveAction`
  - blog-detail → `Article`（含 `author`、`publisher`、`datePublished`）
  - process → `HowTo`（七步驟）
  - contact → `MusicVenue`

## 14. CTA 策略

- **主 CTA 永遠是「訂位購票」**，使用實心赭金按鈕（`.btn--solid`）。
- **次 CTA 為「本月節目單 / 看演出節目」**，使用外框赭金按鈕。
- **每個長頁區塊尾端**都有一個 `.link-stamp` 文字連結（mono 大寫 + 底線），維持單一動線。
- **貼底購票條**：滾過首屏後出現，顯示「剩餘席次」與 CTA，是唯一的 sticky 元素。
- 不使用彈窗、不使用倒數計時器（那是 T011 的語言）。
- 表單一律假送出：按下後按鈕變「已送出 ✓」並顯示綠色提示條，4.2 秒後恢復。

## 15. RWD 規則

- **斷點**：1240 / 1080 / 900 / 760 / 420。
- **1240**：rail 從 84px 縮到 74px，`--pad` 縮小，海報牆後 4 張維持 3 欄。
- **1080**：hero 底部改單欄、播放鈕縮小、story 與 setlist 改單欄、
  海報牆改 6 欄（每張 3 欄）、lineup 改 2 欄、會員方案改橫向排列、footer 改 2 欄。
- **900**：**rail 隱藏、漢堡出現（右上角）**、所有 `padding-right` 歸零、
  hero 改為自然高度、播放鈕移到靜態位置。
- **760**：全部單欄、海報牆 1 欄、facts 2 欄、gal 2 欄、footer 2 欄、
  hero h1 縮至 `clamp(40px, 12.4vw, 66px)`。
- **420**：lineup 1 欄、facts 1 欄、footer 1 欄、gal 1 欄、按鈕縮小。
- 圖片一律 `object-fit: cover` + `aspect-ratio`，不會破版。
- 按鈕最小高度 48px（`.btn` 的 `min-height`）。

## 16. 可替換內容

| 項目 | 搜尋字串 |
|---|---|
| 品牌中文名 | `藍調之夜` |
| 品牌英文名 | `BLUE NOTE 60` / `Blue Note 60` |
| 電話 | `02 2517 6060` / `+886225176060` |
| Email | `front@bluenote60.tw`、`book@bluenote60.tw`、`press@bluenote60.tw` |
| 地址 | `南京東路二段 60 號 B1` |
| 座標 | `25.0525` / `121.5327` |
| 創立年份 | `1962`（出現於 about、footer、index hero） |
| 票價 | `680` / `880` / `1,080` |
| 演出節目 | `services.html` 的六個系列卡與三月節目表 |
| 樂手名單 | `portfolio.html` 的八個 `article.musician` |
| 圖片 URL | 全站 `images.unsplash.com` 連結（見 image-sources.md） |

## 17. 禁止事項

- ❌ 不可改成淺色底主體（紙面只用於特定區塊，不可全站鋪白）。
- ❌ 不可把右側垂直導覽改回頂部水平選單（這是本套的核心識別）。
- ❌ 不可把海報牆改成三欄卡片（會變成 T001 的酒單，失去差異）。
- ❌ 不可移除紙張噪點 overlay（深色會變扁平、紙面會變塑膠）。
- ❌ 不可使用純白 `#fff` 作為文字色。
- ❌ 不可使用現代無襯線字取代 Bebas Neue（會失去凸版印刷感）。
- ❌ 不可在深底使用低對比灰字（對比需 ≥ 4.5:1）。
- ❌ 不可加入購物車、價格篩選、會員登入功能。

## 18. 與相似樣板的差異說明

**本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。**

| 對比對象 | T007 Jazz Club | 對方 |
|---|---|---|
| **T001 Luxury Bar** | 影片海報首屏、右側垂直邊緣導覽、7 張手貼海報牆、紙面/深底交錯、貼底購票條 | 滿版氛圍首屏、頂部水平導覽、Ledger 帳簿酒單、深底單一節奏、巨型外框字尾 |
| **T011 Music Festival** | 復古三色印刷、小尺寸紙張物件、安靜的資訊密度 | 黑紫螢光、倒數計時、巨大斜切字、票根導覽、高資訊密度 |
| **T009 Night Spa** | 60 席的親密尺度、印刷品語彙、節目單敘事 | 深綠療癒、全螢幕單張視覺、幾乎無文字 |

**與 T001 的四項明確差異**：
1. Hero Pattern：`video-poster-hero`（播放按鈕 + 票根卡） vs `fullscreen-atmosphere-hero`
2. Navigation：`vertical-edge-nav`（右側垂直） vs `top-navigation-mobile-drawer`
3. Content Rhythm：`poster-schedule-lineup`（海報牆 → 節目單 → 樂手） vs `visual-story-menu-event-booking`
4. Footer：`poster-stack-footer`（三張海報堆疊） vs `giant-outline-wordmark`（單一巨型字）

**本套獨有的簽名區塊**：
- **海報牆**：7 張手貼海報，每張有雙線框、印刷色調、日期/藝人/票價，
  hover 時跟隨游標 3D 傾斜。這是 T007 唯一擁有的區塊，其他 23 套都沒有。
- **票根資訊卡**：hero 右下角的資訊卡帶打孔（`:before`/`:after` 半圓），
  模擬實體票根的撕線，是「這個房間只賣 60 張票」的視覺隱喻。