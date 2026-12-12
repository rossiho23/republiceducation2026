# 《民國教育委員會》開發任務清單 (TodoList)

- 規格優先原則：所有實作皆嚴格依循 [`spec.md`](./spec.md) 規格書執行。
- 語言要求：全繁體中文記錄。

---

## 階段一：專案架構建立與基礎型別配置
- [x] 使用 CLI 工具建立 Vue 3 + TypeScript + Tailwind CSS 專案環境
- [x] 配置大型機台黑底 Neo-Retro 配色系統 (`tailwind.config.js`)
- [x] 建立資料模型介面：`src/types/quiz.ts` (題目、玩家、學程階段、排行榜、街機設定)
- [x] 建立音效合成器引擎：`src/utils/audioEngine.ts` (Web Audio API 合成投幣音、答對提示、警報聲)
- [x] 驗證開發伺服器運行正常 (`npm run dev`)

## 階段二：題庫狀態管理庫與預設資料庫建置
- [x] 建立狀態庫：`src/stores/questionStore.ts` (Pinia)
- [x] 擴充台灣 90 年代懷舊考題：地理、歷史、三民主義、流行娛樂、生活常識
- [x] 實作隨機題庫篩選演算法 (依難度、學程年級動態出題)
- [x] 建立 Excel / CSV / JSON 批次匯入解析模組 (`xlsx` 套件整合)

## 階段三：遊戲核心玩法引擎開發
- [x] 建立狀態庫：`src/stores/gameStore.ts` (Pinia)
- [x] 實作作答倒數計時器 (每題 10 秒限制，剩 3 秒警報音效)
- [x] 實作連擊計分 (Combo Multiplier) 與升學學分累積機制
- [x] 實作「動態街機難度系統 (Dynamic Rank System)」(依玩家連勝/連敗動態調整)
- [x] 實作晉級升學檢定考規則 (國小 ➔ 國中 ➔ 高中 ➔ 大學)

## 階段四：街機風格前端組件實作
- [x] 實作頂部街機資訊面板組件：`src/components/game/ArcadeHeader.vue` (LED 計分板、HP 愛心、代幣數)
- [x] 實作復古黑板作答卡片組件：`src/components/game/QuizCard.vue` (粉筆字、ABCD 按鍵、倒數燈號)
- [x] 實作答題結果與晉級/淘汰彈窗組件：`src/components/game/ResultModal.vue`
- [x] 實作 9 秒投幣續關倒數組件：`src/components/game/ContinueModal.vue`
- [x] 實作首頁街機啟動畫面：`src/components/game/TitleScreen.vue` (PRESS START TO PLAY, 投幣效果)

## 階段五：自訂題庫與名師形象管理中心 (CMS)
- [x] 實作自訂題庫管理主面板：`src/components/cms/QuestionCMS.vue`
- [x] 支援題庫即時預覽、增刪查改 (CRUD)
- [x] 支援名師授課形象相片更換與語音台詞自訂
- [x] 支援自訂題庫匯出為 JSON / CSV 檔案

## 階段六：系統整合、音效校調與驗收
- [x] 整合所有視圖於主應用入口：`src/App.vue`
- [x] 全面校調 Web Audio API 合成音效之頻率與復古音色
- [x] 撰寫函式級繁體中文 Docstrings 註解
- [x] 執行本地 Production Build 驗證 (`npm run build`)
- [x] 產出專案交付成果報告 `report.md` 與使用手冊 `README.md`

## 階段七：致敬 1993 街機原作「雙軌分叉地圖」與「命運轉學事件」
- [x] 在 `src/types/quiz.ts` 擴充地圖格子類型 (RECOVERY, QUIZ, CANTEEN, TRANSFER, EVENT, THREE_CHOICE, TALENT, TROUBLE, HEALTH, EXTRACURRICULAR, FORK, EXAM)
- [x] 建立雙軌地圖分叉演算法與校園隨機事件庫：`src/utils/boardGenerator.ts`
- [x] 在 `src/stores/gameStore.ts` 實作步數前進、雙軌分支路線選擇 (UPPER/LOWER)
- [x] 實作「轉學格 (TRANSFER)」隨機轉調至不同學制機制
- [x] 實作「三選一送分格 (THREE_CHOICE)」與「天才挑戰雙倍格 (TALENT)」特殊作答邏輯
- [x] 實作「校園福利社 (CANTEEN)」道具購買系統 (名偵探放大鏡、定時懷錶、Pass免試券、冰鎮養樂多)
- [x] 實作全新棋盤地圖組件：`src/components/game/GameBoard.vue` (致敬原作跑馬燈「離畢業還有 10 層次」、橫向卷軸雙軌卡匣、大頭吉祥物標記)
- [x] 實作分叉路線選擇對話框：`src/components/game/ForkModal.vue`
- [x] 實作校園福利社商店對話框：`src/components/game/CanteenModal.vue`
- [x] 實作轉學手續通知對話框：`src/components/game/TransferModal.vue`
- [x] 實作校園突發事件對話框：`src/components/game/EventModal.vue`
- [x] 實作各升學階段專屬「升學檢定大考 Boss 關卡」：`src/components/game/BossExamModal.vue`
- [x] 於 `src/App.vue` 全面整合雙軌地圖棋盤與新式彈窗

## 階段八：經典 16-Bit 復古像素圖標繪製 (純程式化向量/SVG 實作)
- [x] 建立獨立美術圖資庫：`src/assets/pixelArt.ts`
- [x] 繪製 16-Bit 點陣「綠色吉祥物大頭 (Mascot Dice)」
- [x] 繪製日式卡匣雙軌 12 類像素格子圖標 (昇學、隨堂考、三選一、天才、福利社、轉學、事件、健康、課外、分叉、升學大考)
- [x] 建立像素圖標渲染組件：`src/components/game/RetroTileIcon.vue`
- [x] 在 `GameBoard.vue` 與各對話框組件中替換純文字/Emoji，全面升級為正統 1993 大型電玩像素美術

## 階段九：雙人主播即時播報台與電視新聞大頭條開場
- [x] 在 `src/types/quiz.ts` 定義主播與名師形象介面 (`AnchorCharacter`, `SubjectTeacher`)
- [x] 建立角色形象與台詞狀態庫：`src/stores/characterStore.ts`
- [x] 繪製 16-Bit 像素「男主播（民國播報員）」與「女主播（校園特派員）」大頭貼
- [x] 繪製 16-Bit 像素七大學科專屬指導名師肖像
- [x] 實作「電視新聞大頭條開場動畫」組件：`src/components/game/NewsIntroModal.vue` (電視掃描線、快訊跑馬燈、主播即時點評)
- [x] 實作「雙主播電視新聞播音台」常駐 HUD (`ArcadeNewsAnchor.vue` / 整合於 `GameBoard.vue`)
- [x] 在作答黑板 (`QuizCard.vue`) 與大考 Boss 關卡 (`BossExamModal.vue`) 實作學科名師即時登場輔導機制
- [x] 在 CMS 後台 (`QuestionCMS.vue`) 建立獨立的「雙主播台詞與名師肖像管理」分頁，支援自訂頭像與口頭禪

## 階段十：極度現代化 Roguelike 爬塔模式與硬核機制
- [x] 在 `src/types/quiz.ts` 定義 Slay the Spire 樹狀節點與現代肉鴿介面 (`RoguelikeNode`, `SchoolRelic`)
- [x] 建立樹狀分支地圖產生器：`src/utils/roguelikeGenerator.ts`
- [x] 實作「透明分支自選地圖」組件：`src/components/game/RoguelikeMap.vue`
- [x] 實作「信心下注博弈 (Wager)」彈窗組件：`src/components/game/WagerModal.vue`
- [x] 實作「留級警告與期中考補考機制」組件：`src/components/game/RemedialExamModal.vue`
- [x] 實作「8-bit 復古聽力猜歌 (Web Audio FM 合成)」測驗機制
- [x] 實作「局部照片放大破案題 (Visual Clue Zoom)」
- [x] 實作「盲答考驗 (Blackout)」黑板作答反向思維玩法
- [x] 實作「校園稀有被動裝備/聖物系統 (Relics)」
- [x] 於首頁 `TitleScreen.vue` 與主應用 `App.vue` 實作模式選擇 (經典雙軌大富翁 vs 輕度肉鴿選路)

## 階段十一：日系新潮街機風 (Neo-Arcade) 全面視覺重構
- [x] 確立「日系新潮街機風 (Neo-Arcade / Persona 5 × 橫向街機)」設計規範
- [x] 配置 `index.html` 引入「Noto Sans TC」與「Space Grotesk / Changa One」
- [x] 在 `src/style.css` 建立 Neo-Arcade 專屬工具類別 (`neo-cut`, `neo-skew-title`, `neo-hazard-yellow`, `neo-btn`)
- [x] 全面翻新首頁標題組件 (`src/components/game/TitleScreen.vue`)
- [x] 全面翻新作答黑板組件 (`src/components/game/QuizCard.vue`)
- [x] 全面翻新肉鴿分支地圖組件 (`src/components/game/RoguelikeMap.vue`)
- [x] 全面翻新經典雙軌棋盤組件 (`src/components/game/GameBoard.vue`)
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 提交並推送到 GitHub 遠端倉庫自動發布

## 階段十二：全面去除 AI 塑膠感與手繪像素美術重繪
- [x] 重新繪製 8 款 16-Bit 復古像素主角肖像圖資 (`src/assets/pixelArt.ts`)
- [x] 繪製 7 款學科代表色 16-Bit 像素書本名師圖資
- [x] 繪製 7 款肉鴿分支地圖戰術像素徽章
- [x] 修正首頁、地圖與作答介面，確保 100% 使用純正 16-Bit 像素圖資
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 提交並推送到 GitHub 遠端倉庫自動發布

## 階段十三：電腦端寬屏與大字報版面重構 (方案 1)
- [x] 展開主版面至全螢幕寬屏架構 (`max-w-7xl` / `max-w-full`)
- [x] 放大標題、跑馬燈、題目與按鈕字級，達到「日本大字報」震撼排版
- [x] 強化雙軌棋盤與肉鴿地圖橫向展開視覺體驗
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 提交並推送到 GitHub 遠端倉庫自動發布
- [x] 產出大字報重構日誌至 `/log` 目錄與更新 `report.md`

## 階段二十二：依使用者反饋還原為日系新潮街機撞色與大字報版面 (Rollback to Neo-Arcade Style)
- [x] 執行 Git Revert 撤銷 SaaS 風格，完整還原日系新潮街機撞色 (Neo-Arcade)、16-Bit 像素美術與寬屏沉浸大字報版面
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 更新 `spec.md`、`report.md` 與任務日誌 `log/20261020_8.md`
- [x] 將還原代碼推送至遠端 GitHub 倉庫重新發布

## 階段二十三：五關速通賽 vs 十關馬拉松關卡長度自選系統實作 (方案 A)
- [x] 在 `src/types/quiz.ts` 擴充 `GameLengthMode = 5 | 10` 關卡長度列舉型別
- [x] 在 `src/stores/gameStore.ts` 增加 `gameLength` 狀態與 `setGameLength(length)` Action，並連動 `remainingLayers`
- [x] 擴充肉鴿地圖生成器 (`src/utils/roguelikeGenerator.ts`)：支援 5 層速通模式與 10 層完整馬拉松模式動態生成
- [x] 擴充經典雙軌棋盤生成器 (`src/utils/boardGenerator.ts`)：支援 5 關與 10 關卡匣軌道長度與步數動態切換
- [x] 在首頁畫面 (`src/components/game/TitleScreen.vue`) 實作「⚡ 五關速通賽」與「🏆 十關馬拉松」日系大字報切換按鍵組
- [x] 在雙軌地圖與肉鴿地圖 HUD 顯示當前挑戰長度標籤與正確的剩餘關卡數
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出關卡長度自選日誌至 `log/20261020_9.md` 與更新 `report.md`


## 階段二十四：緊急退學與重置入學系統實作 (方案 A)
- [x] 在 `src/stores/gameStore.ts` 之 `ActiveModalType` 增加 `'RESET_CONFIRM'` 類型
- [x] 在 `src/stores/gameStore.ts` 實作 `resetGameToElementary()` 與確認彈窗開關 Action
- [x] 建立日系新潮街機二度確認彈窗組件 `src/components/game/ResetModal.vue`
- [x] 在經典雙軌地圖頂部 HUD (`src/components/game/GameBoard.vue`) 增設「🔄 重置入學」戰術按鈕
- [x] 在樹狀肉鴿地圖頂部 HUD (`src/components/game/RoguelikeMap.vue`) 增設「🔄 重置入學」戰術按鈕
- [x] 在主應用 (`src/App.vue`) 掛載 `ResetModal.vue` 並綁定觸發
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出重置退學日誌至 `log/20261020_10.md` 與更新 `report.md`


## 階段二十五：20關終極長征、國小預設起步與日夜晨昏校舍系統實作 (方案 A)
- [x] 在 `src/types/quiz.ts` 更新 `GameLengthMode = 10 | 20` 並定義 `TimeOfDay` 時段型別
- [x] 在 `src/stores/gameStore.ts` 將初始學程與各處預設全面改為「國小」，並支援 10 關 / 20 關動態步數與進度時段計算
- [x] 在 `src/assets/pixelArt.ts` 繪製國小、國中、高中、大學四套專屬 16-Bit 程式化向量像素校舍圖資
- [x] 擴充肉鴿生成器 (`src/utils/roguelikeGenerator.ts`)：實作 20 層深度網絡 (`generateTwentyFloorMap`)
- [x] 擴充雙軌棋盤生成器 (`src/utils/boardGenerator.ts`)：支援 20 步長卡匣軌道動態生成
- [x] 更新首頁畫面 (`src/components/game/TitleScreen.vue`)：將 5 關更換為「🏆 10 關挑戰賽」與「👑 20 關終極大考驗」
- [x] 在雙軌棋盤 (`src/components/game/GameBoard.vue`) 實現四大學程專屬校舍切換與晨昏光影漸層 (早晨/正午/黃昏/夜晚)
- [x] 在肉鴿地圖 (`src/components/game/RoguelikeMap.vue`) 頂部橫幅連動當前時段光影標籤
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出日誌至 `log/20261020_11.md` 與更新 `report.md`


## 階段二十六：現代旗艦版擬真金屬雙軌介面與雙風格切換系統實作 (方案 A)
- [x] 將 `pic/` 目錄中的四大學程最新設計圖資源安全部署至公開資產目錄 (`public/modern/`)
- [x] 在 `src/types/quiz.ts` 增加 `VisualTheme = 'MODERN_LUXURY' | 'RETRO_ARCADE'` 主題型別
- [x] 在 `src/stores/gameStore.ts` 增加 `visualTheme` 狀態與 `toggleVisualTheme()` Action，支援 LocalStorage 本地儲存
- [x] 實作現代版專屬組件 `src/components/game/ModernGameBoard.vue`，100% 還原截圖中的暗酒紅金屬立體雙軌卡匣、起點昇學、分叉雙箭頭、終點黃金大考與各學程校舍舞台
- [x] 在經典雙軌棋盤 (`src/components/game/GameBoard.vue`) 與頂部 HUD 整合風格切換開關，無縫切換現代旗艦版與復古街機版
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出日誌至 `log/20261020_12.md` 與更新 `report.md`


## 階段二十七：全域主題調度修復與現代版完全響應實作 (方案 A)
- [x] 在 `src/stores/gameStore.ts` 增補 `setVisualTheme(theme: VisualTheme)` Action 支援精準主題設定
- [x] 修復 `src/components/game/ModernGameBoard.vue` 背景圖片 Base URL 絕對路徑缺陷，避免 GitHub Pages 404
- [x] 在 `src/components/game/ModernGameBoard.vue` 增設 `switch-to-roguelike` 事件與頂部功能按鍵
- [x] 修復 `src/components/game/GameBoard.vue` 模板條件分支，確保 `v-if="visualTheme === 'MODERN_LUXURY'"` 正確渲染現代版
- [x] 在首頁畫面 (`src/components/game/TitleScreen.vue`) 新增現代旗艦版與 1993 街機版主題切換面板
- [x] 在肉鴿地圖 (`src/components/game/RoguelikeMap.vue`) 頂部 HUD 支援主題切換按鈕
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將修復與新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出修復日誌至 `log/20261020_13.md` 與更新 `report.md`


## 階段二十八：開頭映畫劇院全螢幕模式與全域 BGM 智慧循環調度實作 (方案 A)
- [x] 部署多媒體檔案：將 `pic/The_Final_Question.mp3` 與 `pic/開頭.mp4` 部署至公開資產目錄 (`public/media/`)
- [x] 建立獨立全域背景音樂引擎：`src/utils/bgmEngine.ts`，支援自動無限循環播放、音量調整、靜音開關與狀態監聽
- [x] 實作電影級開頭映畫組件：`src/components/game/IntroCinema.vue`，支援黑底全螢幕、Autoplay 點擊解鎖提示、跳過按鍵 (SPACE / 點擊) 與淡出過場
- [x] 在主應用入口 (`src/App.vue`) 掛載開頭映畫組件，於網頁載入或重整時優先播放，結束後平滑過渡並啟動 BGM 循環
- [x] 在街機外框組件 (`src/components/retro/ArcadeFrame.vue`) 增設「🎵 BGM」即時開關與音量微調按鈕
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出日誌至 `log/20261020_14.md` 與更新 `report.md`


## 階段二十九：街機投幣式開場映畫與全域 BGM 雙重解鎖實作 (方案 A)
- [x] 重構 `src/components/game/IntroCinema.vue`：採用街機投幣式啟動門 (INSERT COIN / PRESS START)，玩家手勢瞬間解鎖音訊與視訊
- [x] 強化路徑雙重備援解析：在 `IntroCinema.vue` 與 `bgmEngine.ts` 支援 Base URL 與相對路徑備援，徹底杜絕 404
- [x] 移除視訊載入錯誤時的瞬間閃退，改為顯示錯誤重試或友善提示
- [x] 確保 `App.vue` 於開頭映畫完成後 100% 觸發 `bgmEngine.play()` 原聲播放
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將修復代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出修復日誌至 `log/20261020_15.md` 與更新 `report.md`


## 階段三十：最新開頭動畫 1020.mp4 與標題語音避讓混音實作 (方案 A)
- [x] 部署多媒體資產：將 `pic/1020.mp4` 與 `pic/念標題.mp3` 部署至公開資產目錄 (`public/media/` 與 `public/`)
- [x] 更新 `src/components/game/IntroCinema.vue` 視訊來源為 `1020.mp4`，維持投幣啟動與跳過功能
- [x] 升級 `src/utils/bgmEngine.ts`：增加 `playTitleVoiceWithDucking()` 函式，支援標題語音播放期間 BGM 避讓至 15% 襯底，播畢後平滑漸強回復至 35%
- [x] 在主應用入口 (`src/App.vue`) 接軌開頭片頭結束事件，立即觸發「念標題」語音與 BGM 避讓混音
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出日誌至 `log/20261020_16.md` 與更新 `report.md`


## 階段三十一：雙曲佇列交替輪播與現代版最新校舍圖全面升級 (方案 A)
- [x] 部署多媒體資產：將 `pic/Ten_Second_Countdown.mp3` 與最新四張校舍 (`國小.jfif`, `國中.jfif`, `高中.jfif`, `大學.jfif`) 同步部署至 `public/media/` 與 `public/modern/`
- [x] 重構 `src/utils/bgmEngine.ts`：實作 Playlist 雙曲播放清單佇列 (`The_Final_Question` ⇄ `Ten_Second_Countdown`)，曲目播畢自動無縫切換下一首，支援手動切歌 `nextTrack()`
- [x] 升級街機外框頂部 HUD (`src/components/retro/ArcadeFrame.vue`)：呈現當前曲名狀態標籤並增設「⏭️ 下一首」手動切換按鈕
- [x] 更新現代版地圖組件 (`src/components/game/ModernGameBoard.vue`)：校舍背景載入全面對齊 2026-10-20 最新版 `.jfif` 格式
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出日誌至 `log/20261020_17.md` 與更新 `report.md`


## 階段三十二：標題語音手勢預溫熱與視訊播畢零延遲大吼實作 (方案 A)
- [x] 在 `src/utils/bgmEngine.ts` 實作 `warmUpAudioContext()`：於投幣手勢當下預先建立並溫熱 `titleVoiceAudio` 與 `audio` 實例，取得永久手勢特權
- [x] 在 `src/components/game/IntroCinema.vue` 投幣啟動 `startWithUserGesture()` 中同步呼叫 `bgmEngine.warmUpAudioContext()`
- [x] 強化 `playTitleVoiceWithDucking()`：支援主動重試、音軌就緒狀態檢查與多路徑 fallback，確保 100% 發聲
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將修復代碼提交並推送到遠端 GitHub 倉庫自動發布
- [x] 產出修復日誌至 `log/20261020_18.md` 與更新 `report.md`


## 階段三十三：版本發布日誌機制建立與全歷史版本 RELEASE_NOTES.md 交付 (方案 A)
- [x] 建立專案權威發布文件 `RELEASE_NOTES.md`，完整歸納由初始至最新版本之演進紀錄
- [x] 確立發布流程規範：未來每次 Git Commit & Push 均自動於 `RELEASE_NOTES.md` 頂部追加最新 Release Note
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將 `RELEASE_NOTES.md` 與更新代碼提交並推送到遠端 GitHub 倉庫
- [x] 產出日誌至 `log/20261020_19.md` 與更新 `report.md`


## 階段三十四：GitHub 官方 Releases 頁面正式發布 (方案 A)
- [x] 提取 `RELEASE_NOTES.md` 中 `v2.5.0` 之完整發布日誌正文
- [x] 使用 GitHub CLI (`gh release create v2.5.0`) 於遠端倉庫正式建立發布與 Git Tag
- [x] 驗證 GitHub Releases 專頁發布成功，取得官方 Release URL (`https://github.com/rossiho23/republiceducation2026/releases/tag/v2.5.0`)
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 產出日誌至 `log/20261020_20.md` 與更新 `report.md`


## 階段三十五：Web Audio API 標題語音原生緩衝解碼與純序列發聲實作 (方案 A)
- [x] 部署中文與英文雙檔名：確認 `public/media/念標題.mp3`、`public/念標題.mp3`、`public/media/title_voice.mp3`、`public/title_voice.mp3` 均已部署
- [x] 升級 `src/utils/audioEngine.ts`：實作 `preloadTitleVoice()` 與 `playTitleVoice(onEnded)`，使用 Web Audio API 原生 AudioBuffer + BufferSource 100% 絕對解鎖發聲
- [x] 重構 `src/App.vue` 與 `src/utils/bgmEngine.ts`：實作「純序列發聲 (語音落、音樂起)」，等待標題語音以 100% 音量播畢後才啟動 BGM 雙曲循環
- [x] 在 `src/components/game/IntroCinema.vue` 投幣啟動時預先載入並解碼 `念標題.mp3` 快取至記憶體
- [x] 在 `RELEASE_NOTES.md` 追加 `v2.5.1` 發布日誌
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將修復代碼提交並推送到遠端 GitHub 倉庫，並同步發布 GitHub 官方 Release `v2.5.1`
- [x] 產出日誌至 `log/20261020_21.md` 與更新 `report.md`


## 階段三十六：升學大考多媒體支援、超時死鎖修復與聽歌題 BGM 智能避讓實作 (方案 A)
- [x] 升級 `src/utils/bgmEngine.ts`：實作 `pauseForAudioQuiz()` 與 `resumeFromAudioQuiz()`，在音樂題時自動暫停 BGM 且維持玩家靜音防呆
- [x] 更新 `src/components/game/QuizCard.vue`：引入 BGM 避讓聯動，音樂題開始時自動暫停 BGM，作答結束或關閉時無縫恢復，並增設 UI 避讓提示
- [x] 升級 `src/stores/gameStore.ts`：修復 `handleTimeOut()` 於 BOSS 戰超時死鎖問題，實作 `handleBossTimeout()` 與手動換題 `advanceBossQuestionManually()`
- [x] 重構 `src/components/game/BossExamModal.vue`：
  - [x] 完整引入 `melodySynthesizer`，支援 8-Bit 懷舊旋律播放條、狀態指示燈與「▶ 重新播放」按鈕
  - [x] 支援視覺局部放大題（`VISUAL_ZOOM`）模糊遞減渲染
  - [x] 增設作答完成狀態反饋與「下一題 ➔ (ENTER)」雙保險按鈕，徹底根除卡死
  - [x] 增設鍵盤快速鍵支援（A/B/C/D、1/2/3/4 作答，ENTER 推進下一題）
- [x] 在 `RELEASE_NOTES.md` 追加 `v2.5.2` 發布日誌
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 將修復代碼提交並推送到遠端 GitHub 倉庫，並同步發布 GitHub 官方 Release `v2.5.2`
- [x] 產出日誌至 `log/20261020_22.md` 與更新 `report.md`


## 階段三十七：30關長征挑戰 vs 40關終極馬拉松自選系統與程序化地圖實作 (方案 A)
- [x] 在 `src/types/quiz.ts` 更新 `GameLengthMode = 30 | 40` 關卡長度列舉型別與註解
- [x] 在 `src/stores/gameStore.ts` 將 `gameLength` 預設值更新為 `30`，並同步更新相關狀態與函式註解
- [x] 升級經典雙軌棋盤生成器 (`src/utils/boardGenerator.ts`)：支援 30 關（27 格分支）與 40 關（37 格分支）程序化循環擴充與補給站配置
- [x] 升級肉鴿樹狀地圖生成器 (`src/utils/roguelikeGenerator.ts`)：實作 `generateProceduralFloorMap(stage, length)`，支援 30 層與 40 層動態分支、菁英戰、聽力/視覺特考與福利社拓撲連線
- [x] 更新首頁畫面 (`src/components/game/TitleScreen.vue`)：改為「🏆 三十關長征挑戰 (30 關)」與「👑 四十關終極馬拉松 (40 關)」選擇按鈕與預估時間說明
- [x] 更新雙軌棋盤 (`src/components/game/GameBoard.vue`、`src/components/game/ModernGameBoard.vue`) 與肉鴿地圖 (`src/components/game/RoguelikeMap.vue`) 頂部 HUD 長度徽章顯示（30 關 / 40 關）
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 更新 `report.md`、`README.md` 與 `RELEASE_NOTES.md` (`v2.6.0`)
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫，並同步發布 GitHub 官方 Release `v2.6.0`
- [x] 產出日誌至 `log/20261103_1.md`


## 階段三十八：後台管理中心密碼鎖與 10 / 20 / 30 / 40 關四段全自選系統實作 (方案 A)
- [x] 在 `src/types/quiz.ts` 擴充 `GameLengthMode = 10 | 20 | 30 | 40` 四段關卡長度型別
- [x] 在 `src/stores/gameStore.ts` 支援 `10 | 20 | 30 | 40` 四段長度狀態與切換（預設 `10` 關標準挑戰）
- [x] 確認並更新 `src/utils/boardGenerator.ts` 與 `src/utils/roguelikeGenerator.ts` 完整支援 10、20、30、40 四種關卡長度動態生成
- [x] 更新首頁畫面 (`src/components/game/TitleScreen.vue`)：實作「⚡ 10 關挑戰賽」、「🔥 20 關長征賽」、「🏆 30 關大考驗」、「👑 40 關終極馬拉松」四段選擇面板
- [x] 更新雙軌棋盤 (`src/components/game/GameBoard.vue`、`src/components/game/ModernGameBoard.vue`) 與肉鴿地圖 (`src/components/game/RoguelikeMap.vue`) 頂部 HUD 長度徽章顯示（支援 10 / 20 / 30 / 40 關）
- [x] 升級後台管理中心 (`src/components/cms/QuestionCMS.vue`)：實作「🔒 教務處機密後台 · 管理員密碼驗證門」（預設密碼 `1993`）、支援「🔑 修改管理員密碼」與「🔒 鎖定登出」功能
- [x] 執行本地 `npm run build` 編譯檢驗確認 100% 通過
- [x] 更新 `report.md`、`README.md` 與 `RELEASE_NOTES.md` (`v2.7.0`)
- [x] 將新功能代碼提交並推送到遠端 GitHub 倉庫，並同步發布 GitHub 官方 Release `v2.7.0`
- [x] 產出日誌至 `log/20261103_2.md`

## 階段三十九：教務處後台管理員密碼調整（隱藏預設密碼顯示並變更為 0602）
- [x] 更新 `spec.md` 第 18 節管理員密碼規格與 Mermaid 流程／循序圖
- [x] 修改 `src/components/cms/QuestionCMS.vue`：移除介面「(預設密碼：1993)」提示與還原鈕／提示條明碼，並將預設密碼 `DEFAULT_ADMIN_PWD` 修改為 `0602`
- [x] 同步更新 `README.md` 與 `report.md` 紀錄
- [x] 執行 `npm run build` (`vue-tsc && vite build`) 型別檢查與建置驗證
- [x] 更新 `RELEASE_NOTES.md` (`v2.7.1`)，提交變更並推送至遠端 GitHub 倉庫，同步發布 GitHub 官方 Release `v2.7.1`
- [x] 產出本地開發日誌至 `log/20261212_1.md`

## 階段四十：GitHub 靜態題庫檔 (`public/questions.json`) 與全體玩家自動版本同步實作 (方案二)
- [x] 更新 `spec.md` 新增第 19 節：靜態題庫檔結構、自動版本同步機制與 Mermaid 流程／循序圖
- [x] 使用 CLI 指令建立 `src/utils/questionAssetResolver.ts` 與 `public/questions.json` 檔案架構
- [x] 擴充 `src/types/quiz.ts` 新增 `OfficialQuestionBank` 與 `QuestionSyncStatus` 型別定義
- [x] 實作 `src/utils/questionAssetResolver.ts` 處理 `builtin:*` 內建像素圖片代號雙向轉換
- [x] 產出 `public/questions.json`（完整收錄內建 35 題與版本標記）
- [x] 修復 `src/utils/questionParser.ts` 數字答案 `1~4` 解析錯位、補齊 14 學科並新增 `exportOfficialQuestionBankJSON`
- [x] 升級 `src/stores/questionStore.ts` 實作 `syncOfficialQuestions` 自動版本比對、保留自訂題刷新與離線降級機制
- [x] 升級 `src/components/cms/QuestionCMS.vue` 新增同步狀態面板、檢查更新、匯出全體同步檔與完整 14 學科選單
- [x] 執行 `npm run build` 與 Node 驗證腳本確認型別、打包及解析邏輯 100% 通過
- [x] 更新 `report.md` 與 `README.md` 交付文件
- [x] 更新 `RELEASE_NOTES.md` (`v2.8.0`)，提交變更並推送至遠端 GitHub 倉庫，同步發布 GitHub 官方 Release `v2.8.0`
- [x] 產出本地開發日誌至 `log/20261212_2.md`

## 階段四十一：官方題庫大擴充至 301 題與 Release v2.8.1 發布
- [x] 檢驗更新後之 `public/questions.json`（版本 `2026.12.12.1625`，共 301 題，0 筆格式錯誤、0 筆重複 ID）
- [x] 執行本地 `npm run build` 編譯驗證通過
- [x] 更新 `RELEASE_NOTES.md` (`v2.8.1`) 與 `report.md`
- [x] 提交並推送至遠端 GitHub 倉庫 (`origin/main`)，同步發布 GitHub 官方 Release `v2.8.1`
- [x] 產出本地開發日誌至 `log/20261212_3.md`

## 階段四十二：GitHub Actions 部署流程升級至 Node.js 24 與 Release v2.8.2 發布
- [x] 升級 `.github/workflows/deploy.yml` 之 Actions 版本與 Node.js 建置版本至原生 Node.js 24
- [x] 更新 `RELEASE_NOTES.md` (`v2.8.2`) 與 `report.md`
- [x] 提交並推送至遠端 GitHub 倉庫 (`origin/main`)，同步發布 GitHub 官方 Release `v2.8.2`
- [x] 產出本地開發日誌至 `log/20261212_4.md`














