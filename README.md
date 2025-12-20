# 台灣天氣儀表板 🌤️

一個現代化的台灣天氣查詢應用程式，提供全台各縣市即時天氣資訊，採用 React + TypeScript 開發。

## 🚀 專案特色

- **雙模式查詢**：支援單一城市查詢和地區總覽兩種瀏覽模式
- **完整覆蓋**：支援全台 23 個縣市，按北部、中部、南部、東部、離島分類顯示
- **智能載入**：懶加載機制，只在使用者點擊地區時才載入該地區資料
- **快取優化**：10 分鐘快取機制，減少不必要的 API 請求，提升效能
- **響應式設計**：基於 Ant Design 的現代化 UI，支援桌面和行動裝置
- **即時更新**：支援手動重新整理功能，確保資料即時性
- **詳細資訊**：提供溫度、濕度、風速、降雨機率、紫外線等完整天氣資訊
- **地區統計**：提供各地區平均溫度、濕度及最高低溫城市統計
- **錯誤處理**：完善的錯誤處理機制和 10 秒超時設定
- **TypeScript**：完整的 TypeScript 支援，包含 28 種天氣狀況定義

## 🗺️ 支援地區

### 北部地區

- 臺北市、新北市、桃園市、新竹市、新竹縣、苗栗縣、基隆市

### 中部地區

- 臺中市、彰化縣、南投縣、雲林縣

### 南部地區

- 臺南市、高雄市、屏東縣、嘉義市、嘉義縣

### 東部地區

- 花蓮縣、臺東縣、宜蘭縣

### 離島地區

- 澎湖縣、金門縣、連江縣

## 🛠️ 技術架構

- **前端框架**：React 19.1.1 + TypeScript 4.9.5
- **UI 組件**：Ant Design 5.26.7 + Ant Design Icons 6.0.0
- **狀態管理**：React Hooks
- **HTTP 客戶端**：原生 fetch API
- **建置工具**：Create React App 5.0.1
- **快取策略**：記憶體快取 with TTL (10分鐘)
- **日期處理**：Day.js 1.11.13
- **開發工具**：ESLint + TypeScript 嚴格模式

## 📦 專案結構

```
src/
├── App.tsx                      # 主應用程式組件
├── components/                  # React 組件
│   ├── CitySelector.tsx        # 城市選擇器 (23個縣市，按地區分組)
│   ├── SingleCityWeather.tsx   # 單一城市天氣查詢
│   ├── TaiwanRegionalWeather.tsx # 地區總覽 (含統計功能)
│   └── WeatherCard.tsx         # 天氣卡片組件
├── config/                     # 配置檔案
│   └── api.ts                  # API 端點配置
├── data/                       # 靜態資料
│   └── cities.ts               # 台灣縣市資料 (雙語支援)
├── services/                   # 服務層
│   └── weatherService.ts       # 天氣 API 服務 (含快取機制)
├── types/                      # TypeScript 型別定義
│   └── weather.ts              # 天氣資料型別 (28種天氣狀況)
└── utils/                      # 工具函數
    ├── dateFormatter.ts        # 日期格式化工具
    └── errorHandler.ts         # 錯誤處理工具
```

## 🚀 快速開始

### 環境需求

- Node.js >= 14.0.0
- npm >= 6.0.0

### 安裝與執行

1. **克隆專案**

   ```bash
   git clone <repository-url>
   cd weather-dashboard
   ```

2. **安裝依賴**

   ```bash
   npm install
   ```

3. **啟動開發伺服器**

   ```bash
   npm start
   ```

   在瀏覽器中開啟 [http://localhost:3000](http://localhost:3000) 來查看應用程式。

4. **建置生產版本**
   ```bash
   npm run build
   ```

## 📱 使用方式

### 城市查詢模式

1. 點擊頁面上方的「城市查詢」選項
2. 在下拉選單中選擇想查詢的城市（支援中英文搜尋）
3. 查看該城市的詳細天氣資訊，包含：
   - 目前溫度、體感溫度、最高最低溫
   - 濕度、風速、降雨機率
   - 紫外線指數、天氣描述

### 地區總覽模式

1. 點擊頁面上方的「地區總覽」選項
2. 點擊不同地區標籤（北部、中部、南部、東部、離島）
3. 查看該地區統計資訊：
   - 平均溫度與濕度
   - 最高溫與最低溫城市
   - 城市總數
4. 瀏覽該地區所有城市的天氣概況
5. 使用重新整理按鈕更新資料

## ⚡ 效能優化

- **懶加載**：只在使用者點擊地區標籤時才載入該地區資料
- **智能快取**：API 回應資料快取 10 分鐘，減少重複請求
- **並行請求**：地區內多城市資料並行載入，提升載入速度
- **錯誤處理**：完善的錯誤處理機制，含 10 秒超時設定
- **響應式載入**：適應性載入狀態與錯誤提示

## 🔧 開發指令

### `npm start`

以開發模式執行應用程式，支援熱重載

### `npm test`

執行測試套件（目前專案未包含測試檔案）

### `npm run build`

建置生產版本至 `build` 資料夾

### `npm run eject`

⚠️ **不可逆操作**：將 Create React App 的配置檔案展開供自訂

## 🤝 貢獻指南

1. Fork 此專案
2. 建立功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送至分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權條款

此專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案

## 🔧 API 配置

本專案預設連接到 `localhost:3001/api` 的後端服務。如需修改 API 端點：

1. 編輯 `src/config/api.ts` 檔案
2. 或設定環境變數 `REACT_APP_API_BASE_URL`

### API 端點格式
- 單一城市：`GET /api/weather/{cityName}`
- 後端需支援台灣縣市名稱查詢

## 📚 相關資源

- [Create React App 文件](https://facebook.github.io/create-react-app/docs/getting-started)
- [React 19 官方文件](https://react.dev/)
- [Ant Design 組件庫](https://ant.design/)
- [TypeScript 官方文件](https://www.typescriptlang.org/)
- [Day.js 文件](https://day.js.org/)

## 📞 聯絡資訊

如有任何問題或建議，歡迎透過以下方式聯絡：

- 提交 [Issues](../../issues)
- 發起 [Discussions](../../discussions)
