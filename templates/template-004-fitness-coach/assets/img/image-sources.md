# 圖片來源清單 — T004 Fitness Coach

所有圖片皆來自 [Unsplash](https://unsplash.com)，透過 `images.unsplash.com` CDN 直接載入。
使用格式：`https://images.unsplash.com/photo-{ID}?w={寬度}&q=80`

- 檢查方式：逐一以 `GET https://images.unsplash.com/photo-{ID}?w=200&q=40` 驗證
- 檢查日期：2026-12-02
- 檢查結果：**全部 34 個 ID 均回傳 200**
- 用途說明：本樣板圖片僅作為設計示意，正式交付前請替換為客戶自有或授權圖片。
- 授權：Unsplash License（可免費使用於商業專案，不需標示出處；惟不得直接用於轉售圖片本身）。

---

## 一、Hero / 品牌主視覺

| # | 檔案 / URL ID | 用途 | 頁面 | 檢查 |
|---|---|---|---|---|
| 01 | `1550345332-09e3ac987658` | 首屏教練人像（單側硬光、灰階） | index（hero） | 200 |
| 02 | `1581009146145-b5ef050c2e1e` | 品牌引言人像 / 教練卡 | index、about、blog、blog-detail | 200 |
| 03 | `1517963879433-6ad2b056d712` | 頁尾堆疊圖（槓鈴與槓片） | 全站 footer | 200 |

## 二、教練 / 學員人像

| # | 檔案 / URL ID | 用途 | 頁面 | 檢查 |
|---|---|---|---|---|
| 04 | `1594381898411-846e7d193883` | 女性教練卡（林佩儒） | index、about | 200 |
| 05 | `1554284126-aa88f22d8b74` | 深蹲架雙人（黃仲凱卡 / 背景） | index、about、reviews、portfolio、cta | 200 |
| 06 | `1584735935682-2f2b69dff9d2` | 訓練配件（蘇亭安卡 / 輔助工具） | about、portfolio、blog、blog-detail | 200 |
| 07 | `1544005313-94ddf0286df2` | 學員頭像（陳郁婷） | index、reviews | 200 |
| 08 | `1507003211169-0a1dd7228f2d` | 學員頭像（張為閔）／作者頭像 | reviews、blog、blog-detail | 200 |
| 09 | `1494790108377-be9c29b29330` | 學員頭像（吳美惠） | reviews | 200 |
| 10 | `1519085360753-af0119f7cbe7` | 學員頭像（許志豪） | reviews | 200 |
| 11 | `1544145945-f90425340c7e` | 學員頭像（林小姐） | reviews | 200 |
| 12 | `1500648767791-00dcc994a43e` | 學員頭像（黃先生） | reviews | 200 |
| 13 | `1506794778202-cad84cf45f1d` | 學員頭像（許先生） | reviews | 200 |
| 14 | `1534528741775-53994a69daeb` | 學員頭像（張女士） | reviews | 200 |
| 15 | `1531123897727-8f129e1688ce` | 長文作者頭像（王小姐） | reviews | 200 |

## 三、訓練動作 / 器材

| # | 檔案 / URL ID | 用途 | 頁面 | 檢查 |
|---|---|---|---|---|
| 16 | `1558611848-73f7eb4001a1` | 深蹲架與槓片（車庫時期） | about、portfolio、service-detail | 200 |
| 17 | `1517836357463-d25dfeac3438` | 硬舉起槓（文章主圖） | service-detail、blog、blog-detail | 200 |
| 18 | `1599058917212-d750089bc07e` | 戰繩訓練（案例 / 功能區） | portfolio、services、faq | 200 |
| 19 | `1571019613454-1cb2f99b2d8b` | 啞鈴（案例 / 啞鈴架） | portfolio | 200 |
| 20 | `1574680096145-d05b474e2155` | 固定式器械區 | portfolio | 200 |
| 21 | `1593079831268-3381b0db4a77` | 訓練室走道 / 有氧區 | index、portfolio、faq | 200 |
| 22 | `1534438327276-14e5300c3a48` | 健身房全景（場景主圖） | about、services、portfolio、faq、blog、contact | 200 |
| 23 | `1540497077202-7c8a3999166f` | 跑步機沿窗排列 | portfolio、blog | 200 |
| 24 | `1594737625785-a6cbdabd333c` | 拳擊沙袋（案例） | portfolio | 200 |
| 25 | `1570172619644-dfd03ed5d881` | 瑜珈教室（銀髮案例） | portfolio、blog | 200 |
| 26 | `1584466977773-e625c37cdd50` | 教練護槓指導（核心圖） | index、service-detail、booking、process、blog-detail | 200 |
| 27 | `1506126613408-eca07ce68773` | 健康餐盤 | service-detail、blog | 200 |
| 28 | `1583454110551-21f2fa2afe61` | 肩頸恢復處理 | service-detail、portfolio | 200 |

## 四、場域 / 城市

| # | 檔案 / URL ID | 用途 | 頁面 | 檢查 |
|---|---|---|---|---|
| 29 | `1517245386807-bb43f82c33c4` | 台北市區建築（地圖示意） | contact | 200 |

---

## 使用備註

1. **灰階處理**：大部分圖片在 CSS 中以 `filter: grayscale()` 轉為灰階，
   這是本樣板的視覺核心（Hard Light）。替換為客戶照片時，建議原始素材本身就偏暗、
   有明確方向光，避免使用平坦棚拍或高彩度照片。
2. **hover 轉彩**：`.hero__media img`、`.coach__img img`、`.tile img` 等元素在 hover 時
   會由 `grayscale(1)` 轉為 `grayscale(.1)`，作為互動回饋。若替換為彩色照片，效果會更明顯。
3. **頭像尺寸**：僅用於評論卡與團隊區，URL 使用 `?w=200&q=80`。
4. **背景圖**：`cta-band__bg` 為裝飾性背景，`opacity: .22`，仍需具體 alt（描述畫面）。
5. **未使用清單外 ID**：本樣板所有 ID 均取自 `data/image-pool.md` 或經實測驗證通過。
6. 若要整批替換為本地圖，建議維持相同檔名結構以便批次處理。