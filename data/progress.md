# 施工進度看板

> 最後更新：2026-03-01
> 驗收指令：`python data\verify.py`（報告輸出 `data/verify-report.txt`）

## 已完成並通過驗收（0 issues）

| 編號 | 樣板 | 產業 | 模式 | 版型 | 頁數 |
|---|---|---|---|---|---|
| T001 | Luxury Bar | 餐飲甜點 | 深色 | 大圖沉浸式 Hero | 12 |
| T002 | Cyber Security | 科技商務 | 深色 | Dashboard / Data 信任型 | 12 |
| T006 | AI SaaS | 科技商務 | 深色 | Bento Grid 現代資訊版 | 12 |
| T013 | Beauty Studio | 美妝美業 | 淺色 | 左右分割 Split Layout | 12 |

## 施工中

| 編號 | 樣板 | 狀態 |
|---|---|---|
| T003 | Fashion Boutique | 12 頁完成，資料檔缺 |
| T007 | Jazz Club | 進度中 |
| T023 | Coworking Space | 進度中 |
| T005 / T012 / T016 | Film Studio / Art Gallery / Flower Wedding | 已派工 |

## 待派工

T004 Fitness Coach・T008 Premium Car・T009 Night Spa・T010 Architecture Dark
T011 Music Festival・T014 Family Clinic・T015 Brunch Cafe・T017 Organic Grocery
T018 Language School・T019 Home Decor・T020 Pet Clinic・T021 Local Farm
T022 Bookstore・T024 Community Festival

## 共用資產狀態

- `index.html` 主展示站：完成（24 卡片、篩選、搜尋、Grid/List、Prompt modal）
- `template-detail.html` 詳情頁：完成
- `data/templates.json` / `assets/js/data.js`：24 筆，已同步
- `data/layout-assignment.json`：24 套版型差異已定義
- `data/build-guide.md`、`data/image-pool.md`、`data/verify.py`：完成
- `README.md`：完成
- 縮圖：T001 已產生，其餘待各套完成後批次截圖