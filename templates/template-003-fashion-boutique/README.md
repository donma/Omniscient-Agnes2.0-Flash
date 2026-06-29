# NOIR 極致 - 時尚精品網站模板

T003 Fashion Boutique 是一個極簡黑白風格的時尚精品網站模板，專為高端服裝品牌設計。

## 特色

- **嚴格的單色設計** - 僅使用 #000000, #ffffff, #1a1a1a, #f5f5f5
- **時尚編輯風格** - 大圖排版、大量留白、銳利邊緣
- **完整響應式** - 從手機到桌面完美適配
- **SEO 優化** - Schema.org 標記、Open Graph、完整 meta 資訊
- **12 個獨立頁面** - 每個頁面都有獨特的版面配置
- **繁體中文導航** - 傳統中文介面

## 檔案結構

```
template-003-fashion-boutique/
├── assets/
│   ├── css/
│   │   ├── style.css          # 主要樣式表 (~600行)
│   │   └── responsive.css     # 響應式樣式
│   ├── js/
│   │   └── main.js            # 主要 JavaScript
│   └── img/
│       └── image-sources.md   # 圖片來源說明
├── index.html                 # 首頁 - 全屏Lookbook + 商品格線
├── about.html                 # 品牌故事 - 左右分割版面
├── services.html              # 商品系列 - 橫向卡片
├── service-detail.html        # 商品詳情 - 2x3 產品網格
├── portfolio.html             # 選物文章 - Pinterest 瀑布流
├── reviews.html               # 顧客評價 - 評論卡片
├── faq.html                   # 常見問題 - 摺疊式問答
├── booking.html               # 預約賞光 - 表單 + 門市資訊
├── process.html               # 購物流程 - 4步驟說明
├── blog.html                  # 文章列表 - 編輯式版面
├── blog-detail.html           # 文章詳情 - 全編輯版面
├── contact.html               # 詢問方式 - 地圖 + 表單
├── template.json              # 模板配置
├── tags.json                  # 標籤
├── README.md                  # 本檔案
└── prompt.md                  # 提示檔案
```

## 快速開始

1. 將整個 `template-003-fashion-boutique` 資料夾部署到您的伺服器
2. 所有頁面均為靜態 HTML，可直接在瀏覽器中開啟
3. 替換 `assets/img/` 中的圖片為品牌自有圖片
4. 修改 `template.json` 中的品牌資訊

## 技術規格

- **框架**: Bootstrap 5.3.2
- **圖示**: Font Awesome 6.5.1
- **字型**: Google Fonts - Noto Sans TC
- **語言**: zh-Hant (繁體中文)
- **Schema**: ClothingStore JSON-LD

## 導航結構

| 頁面 | 路徑 | 說明 |
|------|------|------|
| 首頁 | index.html | 全屏Lookbook、商品系列、Instagram |
| 品牌故事 | about.html | 品牌宣言、價值觀、歷程 |
| 商品系列 | services.html | 三大系列橫向展示 |
| 商品詳情 | service-detail.html | 單一系列展示 + 產品網格 |
| 選物文章 | portfolio.html | Pinterest 瀑布流画廊 |
| 顧客評價 | reviews.html | 評星 + 評論卡片 |
| 常見問題 | faq.html | 摺疊式問答 |
| 預約賞光 | booking.html | 預約表單 + 門市資訊 |
| 購物流程 | process.html | 4步驟購物體驗 |
| 選物文章 | blog.html | 編輯式文章列表 |
| 文章詳情 | blog-detail.html | 完整文章版面 |
| 詢問方式 | contact.html | 門市地圖 + 詢問表單 |

## 品牌資訊

- **品牌名稱**: NOIR 極致
- **Logo**: "NOIR 極致"
- **CTA 按鈕**: "預約賞光"
- **配色**: 嚴格黑白單色

## 授權

本模板使用 Unsplash 圖片作為示範，建議替換為自有圖片。
