# 圖片來源紀錄 · T006 HALO AI

## 使用規則

本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有圖片或已授權圖片。
所有圖片取自 Unsplash，透過 `images.unsplash.com` CDN 直接載入，無需登入、無浮水印、
未使用競爭對手或品牌專屬商品照。

Unsplash License：<https://unsplash.com/license>（可免費商用，無需署名，但不得轉售原圖；
建議在正式交付時仍保留本紀錄以利追溯）。

## 圖片清單

| 檔名 / URL（photo-ID） | 用途 | 來源 | 檢查狀態 | 備註 |
|---|---|---|---|---|
| photo-1620712943543-bcc4688e7485 | 首頁 og:image、AI 視覺 | Unsplash | 可顯示 | 抽象 AI 視覺，深色調 |
| photo-1519389950473-47ba0277781c | 首頁 Bento 產品照、服務頁 Hero、文章配圖 | Unsplash | 可顯示 | 團隊看螢幕 |
| photo-1551288049-bebda4e38f71 | 首頁 Feature 圖、文章圖 | Unsplash | 可顯示 | 數據圖表儀表板 |
| photo-1521737711867-e3b97375f902 | 案例一、Hero 意象 | Unsplash | 可顯示 | 共享桌面團隊 |
| photo-1531973576160-7125cd663d86 | 案例二、服務頁會議圖 | Unsplash | 可顯示 | 會議桌 |
| photo-1497215728101-856f4ea42174 | 案例三、遠端工作 | Unsplash | 可顯示 | 筆電工作 |
| photo-1460925895917-afdab827c52f | 金融案例、文章圖 | Unsplash | 可顯示 | 分析報表 |
| photo-1573496359142-b8d87734a5a2 | 醫療案例 | Unsplash | 可顯示 | 醫療團隊 |
| photo-1522202176988-66273c2fd55f | 教育案例 | Unsplash | 可顯示 | 團體討論 |
| photo-1556761175-b413da4baf72 | 團隊討論、about 白板圖、reviews 長篇圖 | Unsplash | 可顯示 | 團隊討論 |
| photo-1504384308090-c894fdcc538d | 製造業案例、開放辦公室 | Unsplash | 可顯示 | 開放辦公室 |
| photo-1527192491265-7e15c55b1ed2 | about 主圖 | Unsplash | 可顯示 | 白牆辦公室 |
| photo-1555949963-aa79dcee981c | blog 精選、blog-detail 主圖 | Unsplash | 可顯示 | 程式碼 |
| photo-1526374965328-7f61d4dc18c5 | blog-detail 圖二、文章列表 | Unsplash | 可顯示 | 矩陣資料 |
| photo-1563986768609-322da13575f3 | 文章列表（地端部署） | Unsplash | 可顯示 | 伺服器機房 |
| photo-1451187580459-43490279c0fa | FAQ og:image、contact 地圖示意 | Unsplash | 可顯示 | 地球網路 |
| photo-1558494949-ef010cbdcc31 | 文章列表（整合） | Unsplash | 可顯示 | 網路線 |
| photo-1518770660439-4636190af475 | 文章列表（推論） | Unsplash | 可顯示 | 晶片 |
| photo-1517048676732-d65bc937f952 | booking og:image | Unsplash | 可顯示 | 玻璃窗辦公 |
| photo-1677442136019-21780ecad995 | Schema logo 用 | Unsplash | 可顯示 | AI 抽象 |
| photo-1531123897727-8f129e1688ce | Bento 頭像、about 團隊 | Unsplash | 可顯示 | 女性 |
| photo-1507003211169-0a1dd7228f2d | Bento 頭像、about 團隊 | Unsplash | 可顯示 | 男性 |
| photo-1494790108377-be9c29b29330 | Bento 頭像、reviews 評價、blog 作者 | Unsplash | 可顯示 | 女性 |
| photo-1519085360753-af0119f7cbe7 | Bento 頭像、about 團隊 | Unsplash | 可顯示 | 男性 |
| photo-1544005313-94ddf0286df2 | Bento 引言頭像、about、reviews | Unsplash | 可顯示 | 女性 |
| photo-1534528741775-53994a69daeb | reviews 評價頭像 | Unsplash | 可顯示 | 女性 |
| photo-1500648767791-00dcc994a43e | reviews 評價頭像 | Unsplash | 可顯示 | 男性 |
| photo-1506794778202-cad84cf45f1d | reviews 評價頭像 | Unsplash | 可顯示 | 男性 |
| photo-1472099645785-5658abf4ff4e | reviews 評價頭像 | Unsplash | 可顯示 | 男性 |

## 驗證方式

所有 URL 皆以 `?w=200&q=40` 發出 HTTP 請求驗證，回應 `200 / 206` 且
`content-type` 為 `image/*`。共 29 個唯一 photo-ID（含 8 個頭像），無 403 / 404，
全部取自 `data/image-pool.md` 的「科技 / 資安 / SaaS」「辦公 / 共同工作」「人物」分類，
以及「醫療」「教育」「建築」「書店」分類中少量延伸使用。

## 替換建議

| 區塊 | 建議替換為 |
|---|---|
| Bento 產品照 | 真實產品介面截圖或團隊使用實拍，橫式 16:10 |
| 案例卡 | 客戶授權的辦公情境照，16:10 |
| 團隊照 | 統一光源與背景，直式 4:5 |
| 頭像 | 統一裁切為正方形，輸出圓形 |
| 文章圖 | 橫式 16:9，避免文字入鏡 |
| 地圖示意 | 替換為 Google Maps iframe（深色 filter） |
