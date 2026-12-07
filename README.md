<div align="center">

<img src="assets/icons/brain-health.svg" alt="阿茲海默症自我檢測標誌" width="88" height="88">

# 阿茲海默症自我檢測（Alzheimer’s Self-Check）

**隱私優先的腦健康衛教與失智風險因子自我盤點網站**

[線上使用](https://bruce-yang-422.github.io/alzheimers-self-check/) · 繁體中文 · [English](README.en.md)

<p>
  <img src="https://img.shields.io/badge/Languages-8_語系-2d6a56?style=flat-square" alt="支援 8 種語言">
  <img src="https://img.shields.io/badge/Privacy-100%25_本機處理-16332c?style=flat-square" alt="100% 本機處理">
  <img src="https://img.shields.io/badge/Stack-HTML_%C2%B7_CSS_%C2%B7_JS-44735f?style=flat-square" alt="純前端 HTML CSS JS">
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-c98f22?style=flat-square" alt="GitHub Pages 直接部署">
</p>

</div>

這是一個以隱私優先為設計原則的腦健康衛教網站，協助使用者與家人盤點可改善的失智風險因子，或整理近期察覺的記憶與日常生活能力變化，並產生可列印、另存為 PDF 的行動摘要，方便後續與醫療專業人員討論。

> [!IMPORTANT]
> 本網站提供之問卷係依公開研究與衛教資料自行編製，**未經臨床驗證**。檢測結果僅反映本次作答內容，無法估算個人罹病機率，亦不得用於醫療診斷、治療或排除疾病。詳情請參閱[醫療免責聲明](DISCLAIMER.md)。

## 為什麼建立這個專案

- **雙路徑自我盤點**：依使用者當下需求分為兩份問卷——協助已察覺認知或生活功能變化的民眾（或家屬）整理觀察紀錄，或協助關心預防保健的民眾盤點可調整的健康與生活習慣。
- **隱私優先、零追蹤**：不需登入、不蒐集姓名或聯絡資訊，所有作答僅於瀏覽器當頁記憶體中即時運算，不上傳伺服器、不寫入本機儲存空間，且未載入任何第三方分析或字型 CDN（詳見[隱私說明](PRIVACY.md)）。
- **結構化行動摘要**：依回答自動整理改善優先度、領域分布、健康關注與待確認項目，並附帶對應的日常保健建議、頁內多語系免責／隱私彈窗與列印專用版面。
- **8 種語言即時切換**：預設為繁體中文，支援 English、Bahasa Indonesia、Tiếng Việt、ภาษาไทย、日本語、한국어、简体中文。
- **零相依純前端架構**：僅使用原生 HTML、CSS 與 JavaScript，開啟即用，不需後端服務或複雜建置流程。

## 開始使用

### 使用問卷功能

開啟網站後，依目前情況點選首頁對應的問卷入口即可開始作答：

- **記憶或生活能力有變化（8 題）**：評估近 6 個月與以往相比的近期記憶、行程記憶、語言表達、方向感、注意力、帳務安排、獨立生活與日常影響；可由熟悉近況的家人陪同作答。結果會依變化頻率與日常影響程度，整理可帶往門診討論的項目與就醫提醒。
- **想了解可改善的失智風險因子（18 題）**：包含 3 題基本資料（年齡、家族病史、教育程度，均提供「不願回答」）與 15 題健康生活因子（涵蓋心血管與代謝、生活習慣、心理與社交、感官與環境）。結果會將不可改變的背景資訊與可改善的「健康關注」、「待確認」項目分開呈現，並提供具體建議。

完成作答後，可點選 **列印行動摘要**，透過瀏覽器列印或另存為 PDF 保存；點選頁尾的 **醫療免責聲明** 或 **隱私說明**，可在當前頁面直接以彈出視窗檢視完整說明，不會中斷作答或清除結果。

### 在本機執行與預覽

本專案不需安裝任何套件即可直接預覽，任選以下方式之一：

1. 直接用瀏覽器開啟根目錄的 [index.html](index.html)。
2. 若使用 VS Code 且已安裝 Live Server 擴充功能，可直接開啟首頁（專案已於 [.vscode/settings.json](.vscode/settings.json) 預設連接埠為 `5501`）。
3. 使用任意靜態網頁伺服器（例如 `npx serve .` 或 `python -m http.server`）提供專案根目錄。

### 部署方式

本專案專為根目錄靜態部署設計，於儲存庫的 GitHub Pages 設定選擇從目標分支的 `/(root)` 發布（搭配根目錄 [.nojekyll](.nojekyll) 與 [sitemap.xml](sitemap.xml)）後，直接 `git push` 即可正式上線更新，無需任何建置步驟。

## 專案結構

```text
alzheimers-risk-check/
├── index.html                                # 網站主頁（首頁、問卷、結果摘要、日常保健、FAQ、免責／隱私彈窗）
├── sitemap.xml                               # 搜尋引擎網站地圖
├── .nojekyll                                 # 停用 GitHub Pages Jekyll 處理，直接提供靜態檔案
├── .gitignore                                # Git 忽略清單
├── README.md                                 # 繁體中文說明文件（主檔）
├── README.en.md                              # 英文說明文件
├── DISCLAIMER.md                             # 醫療免責聲明
├── PRIVACY.md                                # 隱私與資料處理說明
├── assets/
│   ├── css/
│   │   ├── styles.css                        # 全站設計系統、導覽列、首頁、內容區塊、彈窗與響應式樣式
│   │   └── assessment.css                    # 問卷流程、表單驗證提示、結果儀表板與列印專用樣式
│   ├── js/
│   │   ├── app.js                            # 問卷流程控制、語系切換、優先度計算、結果渲染與彈窗互動
│   │   ├── questions.js                      # 繁體中文題庫（A01–A03 背景、B01–B15 健康因子、C01–C08 認知變化）
│   │   ├── recommendations.js                # 各健康因子對應之繁體中文日常保健建議
│   │   └── locales.js                        # 8 語系介面文案、題目、選項、建議、風險說明與免責／隱私彈窗內容
│   ├── icons/
│   │   ├── brain-health.svg                  # 品牌 SVG 標誌
│   │   ├── brain-health.png                  # 品牌 PNG 圖示
│   │   ├── brain-health.ico                  # 瀏覽器頁籤 Favicon
│   │   ├── activity.svg                      # 日常保健圖示：規律活動
│   │   ├── connection.svg                    # 日常保健圖示：社交互動
│   │   ├── senses.svg                        # 日常保健圖示：聽力與視力
│   │   ├── vascular.svg                      # 日常保健圖示：血管健康
│   │   └── wellness-banner.svg               # 保健區塊裝飾橫幅 SVG
│   └── images/
│       ├── family-notebook-banner.png        # 「如何使用結果」區塊橫幅插圖
│       ├── park-companions-banner.png        # 「日常腦健康建議」區塊橫幅插圖
│       ├── brain-health-collage-banner.png   # 腦健康主題拼貼橫幅插圖
│       ├── social-preview.jpg                # 社群分享預覽圖（Open Graph / Twitter Card）
│       └── social-preview.svg                # 社群分享預覽圖原始檔
└── .vscode/
    └── settings.json                         # VS Code Live Server 預設連接埠（5501）
```

## 研究依據與使用限制

網站內容與風險因子分類參考下列公開醫學與公共衛生文獻（完整連結亦列於網站「研究來源與使用限制」區塊）：

- 2024 年《Lancet》委員會報告（14 項可調整失智風險因子）與 UCL 摘要
- 世界衛生組織（WHO）失智風險降低建議
- 美國疾病管制與預防中心（CDC）阿茲海默症徵兆與症狀說明
- 阿茲海默症協會（Alzheimer’s Association）2025 年報告
- ANU-ADRI 簡短版信度研究（僅作為研究背景參考，本站未採用其題目或計分方式）

若您或家人觀察到持續的認知或日常功能變化，請諮詢家庭醫學科、神經內科、精神科或失智共同照護中心；如突然出現意識混亂、說話困難或單側無力，請立即聯絡當地緊急救護（臺灣 119）。

## 維護與問題回報

### 維護指引

- **文件同步**：本檔（[README.md](README.md)）為繁體中文主檔；更新文件內容時，請同步維護英文版 [README.en.md](README.en.md) 的對應段落。
- **內容修改**：調整題目與選項請修改 [assets/js/questions.js](assets/js/questions.js)，更新保健建議請修改 [assets/js/recommendations.js](assets/js/recommendations.js)，調整多語系文字與彈窗文案請同步更新 [assets/js/locales.js](assets/js/locales.js)，修改評分與結果呈現邏輯請見 [assets/js/app.js](assets/js/app.js)。

### 取得協助與回報問題

如發現介面排版、多語翻譯、操作流程或衛教內容上的問題，歡迎透過本儲存庫的 **Issues** 頁面回報，並建議提供以下資訊以利排查：

- 使用的裝置與瀏覽器版本
- 問題重現步驟與實際／預期行為
- 若附上畫面截圖，請務必先移除任何個人健康資料或敏感資訊
