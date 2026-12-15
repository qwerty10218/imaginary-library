# ChatGPT 交付素材接收紀錄

依 [AI_COLLAB_WORKFLOW.md](AI_COLLAB_WORKFLOW.md) 增量維護。僅記本次已辨識／處理項目，不把所有未追蹤檔案當成 ChatGPT 交付物；私人全文、本機路徑及敏感設定只存忽略的本地索引。下列日期是本輪盤點日，不冒充歷史來源的原始接收日期。

## 紀錄格式

每批記錄：接收／盤點日期、原始檔名與類型、原始位置、整理後位置、是否整合、是否需要部署、原件是否歸檔及保存位置、必要 SHA-256 或 manifest、待確認事項。狀態可用「已整合」「僅歸檔」「待判定」「歷史保留」「規則文件」。同一原件未變更時引用舊紀錄，不重複雜湊所有歷史檔。

## 2026-10-27 初始盤點：建立規範，不搬歷史檔案

| 原件／類型 | 原始位置及目前去向 | 整合／部署 | 原始保存與去重 | 待確認／處置 |
| --- | --- | --- | --- | --- |
| 本次「長期協作與素材自動歸檔規範」／UTF-8 TXT | 本次訊息附件 `貼上的文字.txt` → AGENTS.md、本流程及本紀錄 | 規則文件；不部署為網站頁面 | 原附件留原位；SHA-256 見下方實測補記 | 已依作者任務整理，無素材搬移 |
| `叫我沈總_正式上架包/`／歷史來源資料夾 | 根目錄原位保留 | 已有正式作品，但本輪不重新判定每檔整合狀態；來源包不部署 | 忽略來源原位保存；既有 `_archive/phase1-source-manifest.json` 為歷史去重依據，本輪未重算全包 | `_archive/INDEX.md` 記載舊本地腳本路徑依賴；不自行搬移 |
| `台南少年追風記_首發包/`／歷史來源資料夾 | 根目錄原位保留 | 已有正式系列；本輪不重整／重發，來源包不部署 | 忽略來源原位保存；歷史 manifest 同上，本輪未重算全包 | 存在歷史路徑依賴紀錄，維持原位 |
| `台南少年追風記_MP3唱盤整合版新版/`／歷史來源資料夾 | 根目錄原位保留 | 現有正式音樂依 metadata；本輪不新增音樂或部署來源包 | 忽略來源原位保存，不重複複製或重算全包 | scripts/preview.mjs 尚有本地音樂來源路徑，搬移須另核對 |
| 既有 D 版圖示與完整版 Logo／PNG、ICO、JPEG、來源腳本 | 正式成品 `web/assets/icons/`、頁首 `web/assets/branding/brand-logo.png`；其他來源與舊版在 branding 本地忽略區 | 先前已整合並發布；本輪不重產、不改引用 | 詳見 FAVICON_ASSETS.md；本地 `web/assets/branding/favicon-inventory.json` 有原名／目的地／SHA-256 | 已有來源紀錄，沿用，不再複製一套 |

根目錄目前沒有另見散落的新 ZIP、小說 MD 或圖片；必要設定、正式資料夾及歷史來源包保持原狀。`_archive/`、`.local/`、`.migration-backup/` 都不是本次新增交付，不刪除、不搬移。尚未完成原位歸檔的歷史來源不代表網站缺少正式依賴，後續整理須先查引用。

本次附件實測：UTF-8 可解碼、11475 bytes；SHA-256：`6def51a32b5e12a6c1415a17e7b0101a2add16e2424cd1ab20ecc98b15ecdd21`。原附件完整保留，未複製到網站資產。


## 2026-10-27 EP.04〈30CM〉與台南來源整理（作者授權上線）

- `30CM/04-30CM.md`（UTF-8 Markdown，21,618 bytes，SHA-256 `c963d074213fba0e70957628ac7dfb094068eea0001664a2dd72d7cd38ca1cb0`）→ `content/works/tainan-youth-wind/chapters/ep04.md`；僅按作者指示替換三處「大屌歌」為「大屌哥」。五則註解逐字接入 notes.json，延伸聆聽與選曲由 metadata 連接。
- `30CM/CODEX_PROMPT_EP04.txt`、`README.txt` 為來源說明，不進正式網站；原包三檔完整保存 `_archive/source-packages/chatgpt/2026-10-27/tainan-ep04/30CM/`。附帶指令僅供參考，以當次作者要求為準。
- 根目錄 `頑童-30CM.mp3`（4,874,874 bytes，ID3/MPEG，可由瀏覽器解碼，378.160181 秒，SHA-256 `557b96d9ec60eac1c2e1a0914b351d111c133a0fc2cab4043c648c648fd3924e`）→ `web/assets/music/thirty-centimeters.mp3`，依作者本次指示隨章接入播放器。原件同批歸檔，複製位元一致。
- 兩個歷史台南包已移至 `_archive/source-packages/tainan/legacy-first-release/` 與 `legacy-vinyl-package/`；連同本輪新來源共 28 檔全部 SHA256 校驗相同，manifest 在該區 `2026-10-27-manifest.json`，不公開。預覽／現行測試改用正式音檔，歷史本地快照的舊路徑保留為歷史，不作現行執行入口。
- 根目錄新 `30CM/` 及 MP3 重複副本依作者要求，待部署與線上全文／音檔核對成功後才移除；歸檔原件持續保留。其他作品來源、備份及 .migration-backup 不動。以上更新取代初始盤點中台南來源仍在根目錄的狀態。


## 2026-10-28 EP.05〈夢醒時分〉完整交付

- 實際入口為根目錄 `夢醒時分完整上架包/`（已解包六檔），未提供指定 ZIP，故無 ZIP 解壓。四份文件均通過 SHA256SUMS；章節原稿 SHA-256 `9242b77d1a674cb204541dca5a63d9b57f59bf98661701033a923f0ea3f7cd76`。
- 正文 → content/works/tainan-youth-wind/chapters/ep05.md；兩份 CREATIVE 文件 → 00_PROJECT/ 同名檔；README／SHA256SUMS 只歸檔。原件完整保存 `_archive/source-packages/chatgpt/2026-10-28/tainan-ep05/`，manifest.json 記六檔大小與雜湊，複製後逐檔核對。
- `伍佰-夢醒時分.mp3` → web/assets/music/dream-awakening.mp3，5,431,934 bytes，ID3/MPEG，瀏覽器解碼 226.255238 秒；SHA-256 `8f203eccea798bd1c57504cfa119bb6abd744daee6680d1ffe0ae1b923e84e26`，原件及正式檔位元相同。作者本次明確要求隨章發布；公開音樂與歌詞授權仍由作者另行確認。
- 歸檔不進 Git／Build；部署核對成功後才清除本次入口重複副本。發布結果以本輪最終回報為準。


## 2026-10-28 EP.04〈30CM〉v3 精簡定稿（本輪授權發布）

- 作者指定根目錄 `04-30CM_精簡試讀版_v3_統一大屌哥.md` 為唯一母本；9,719 bytes，SHA-256 `267a6986f42440dbe3d2d8aca7fdd86571cae574073918eb0cedafc8d499a3ff`。原樣取代 content/works/tainan-youth-wind/chapters/ep04.md，來源與正式檔逐位元一致，無正文重寫。大屌哥實測 5 處、大屌歌 0 處，保留散步、翔宇道歉、十年之約、合照與紅燈歌曲結尾。
- 沿用原 slug、章節順序、五則文化註解、延伸聆聽及歌曲；v3 的註4優先於先前未提交的簡短措辭，notes.json 已與 v3 同步（內容回到已提交版本），舊差異僅留本地稽核記錄。其他四章、閱讀器、播放器、繁簡原始位元未變。
- npm run check、npm test（9 項）、npm run build、release gate、EP.04 四尺寸、台南舊四篇註解／音樂回歸、chapter-music 390/1440 通過。另以 375/390/430/1440 逐頁掃描所有五註，無空頁／溢出，確認章末聆聽；iPhone Safari 實機未驗。發布前仍須精確暫存樹獨立驗證。
- 作者特別允許此次交付副本驗證後直接刪除、不另歸檔；檢查未追蹤狀態、路徑及正式程式無引用後，只刪除本輪根目錄 v3 副本。既有舊版原件與 v3 內容不同且屬歷史來源，完整保留，未刪備份。
- 初始 main／origin/main 為 fd8ea0a；既有沈總整理等無關文件差異保留、不夾帶。本輪已授權 Commit／Push，準備依既有 Pages 流程發布；實際結果以本輪最終回報及 .local/ep04-v3/ 證據為準。


## 2026-10-30 《規矩是死的，你也是》第一包

六檔來源已逐檔 SHA-256 核對保存於忽略的 _archive/source-packages/chatgpt/2026-10-30/rules-first-package/（manifest.json）。正文原樣整合，SHA-256 0b2f2e41cccdf81bf5ab36c5f2c06bbdd98611461d6c1a43e90358c94a5b7fcd。依作者補充以 cover.png 為準，以 Pillow 無損轉 WebP，1024×1536、解碼像素完全一致；正式 WebP SHA-256 031677c9afae2f49934c394cd1bc46b1161d9230e56480e39b8712c709528d9f。原包 WebP 不採用。來源包不進 Git／Build；待部署逐檔核對成功才清除根目錄入口。


## 2026-10-30 繁簡詞語修正

共用 language.js 補正「倒楣→倒霉」，保留「門楣→门楣」與既有「擡→抬」修正，繁體正文不變。新增 language.test.mjs，檢查乾／幹、髮／發、后／後、鍊／鏈、菸／煙、人物地名與繁體還原。check、11 項單元測試、build、release gate 通過；390/1440 實際閱讀頁簡體詞語、重載與繁體恢復、HTML 屬性／路由／code 保護通過，並批次檢查四作品 metadata 與十章轉換及原文還原。此段寫入時尚待精確提交樹與 Pages，沿用本輪新書發布後修正授權；部署結果見本輪最終回報及 .local/language-fix/。未收到新增素材，未搬移來源，既有文件差異保留且排除提交。


## 2026-10-30 第一章雙插圖

原始兩圖已複製核對保存於忽略的 _archive/source-packages/chatgpt/2026-10-30/rules-ep01-illustrations/，manifest.json 記對照；ep01_shiqiao_checkpoint.png：2325808 bytes，SHA-256 9a90c57a50a05cd4021fe8c0ea6b7d50c4ba9276d43d5c8be37e66d3e6a4faaa；ep01_shiqiao_gunpoint.png：2353153 bytes，SHA-256 b1a5bd5faa2068b67e9faf4a42c18066f03421d870c4eb0776bf1441f117024b。待本輪部署與線上核對成功後清除根目錄兩個 PNG，原圖歸檔保留。

作者本輪已明確授權 Commit／Push／部署與原圖歸檔、入口清理。寫入時尚待精確暫存樹及 Pages 驗證；既有五份歷史文件差異安全排除，發布結果見本輪最終回報及 .local/ep01-illustrations/。


## 2026-10-31 第一章插圖改至正文開頭

依作者最新指示，兩張內文插圖從中段移至章名之後、第一段正文之前，順序為遞菸→拔槍，各引用一次。正式封面與圖片位元不變；移除圖片標記後正文與上一版逐位元相同。無新增來源交付，不需歸檔或清理。check、11 項單元測試、build、release gate 已通過；手機／桌面與精確提交版本驗證進行中，通過後沿用本次上線授權發布。原有五份文件未提交內容保留且排除；最終測試／部署結果見本輪回報與 .local/ep01-opening/。


## 2026-11-01 《規矩》第二章與通用上架規則

六檔來源逐檔核對 SHA-256 保存於忽略的 `_archive/source-packages/chatgpt/2026-11-01/rules-ep02/`，manifest.json 記原件，integration.json 記正式對照及衍生圖雜湊。新增 ep02.md、metadata 與三張正式 WebP；依作者要求優先沿用已驗收章首插圖慣例，三圖按算命→盤查→茶館排序各一次。正文僅適配圖位、路徑與既有腳註格式；兩註保留完整解釋，移除轉換後會形成空頁的章末註解分隔線。第三圖以內建 imagegen 移除白邊，生成 1536×1024，細節略有變化，非像素一致裁切；原 PNG 與修圖均保存。前兩圖以原尺寸無損 WebP。

第一章兩處二十二塊分別為出逃全部家當與脫險後餘額，無中途收入；依作者本輪確認條件改成八十塊，其他金額對白不變。新增 CHAPTER_PUBLISH_WORKFLOW.md，連入 AGENTS 與協作 SOP，規範章首位置、例外、圖像、註腳、歸檔、入口清理及完整發布。封面、其他作品與播放器不改。

check、11 項單元測試、build、release gate、workflow 已執行通過；430px 發現註解分隔線獨佔末頁，已修正後重跑四寬度三主題、翻頁／滾動、腳註／繁簡／進度回歸。精確暫存樹與 Pages 結果以本輪最終回報、`.local/rules-ep02/` 證據為準；未提前宣稱部署成功。既有五份歷史文件差異保留並安全排除提交。


## 2026-11-01 第二章完整修訂稿替換

依作者指定根目錄 `第二章_你他娘的_二十大洋_完整修訂.md` 更新既有 ep02；來源 34,134 bytes，SHA-256 `37ac0d58e453985f5f45981f45e6d102fb9d472649d1c44d39a16bd174d826af`。原件保存忽略的 `_archive/source-packages/chatgpt/2026-11-01/rules-ep02-full/`，manifest 記雜湊。正文逐字比對一致，僅移除來源中段圖標記、保留現行三圖章首 HTML，適配兩則新版註腳至既有格式。未潤稿或刪減；其他章節、metadata、正式圖片、封面、閱讀器及規則均不改。

check、11 項單元測試、build、release gate 已通過；四尺寸三主題逐頁／滾動、圖片／註腳／繁簡／進度測試、精確暫存版本獨立驗證與 Pages 發布依本輪證據 `.local/rules-ep02-full/` 及最終回報確認，不提前宣稱上線。既有五份文件差異保留且排除提交。成功後核對原件歸檔再清理本次根目錄副本。


## 2026-11-01 第二章 fixed 稿更新

作者指定 `ep02_fixed_preview_and_source/chapters/ep02.md` 為本次唯一文字來源；實際包內只有此檔，無額外修正 Prompt。24,079 bytes，SHA-256 `4b827c69ac8eb5c9855452a7d8757736acc0a85d2da5d0340f5813da098dc072`，原件逐位元核對保存 `_archive/source-packages/chatgpt/2026-11-01/rules-ep02-fixed/chapters/ep02.md`，manifest 記雜湊。正文核對來源一致，保留內文場景分隔，四則註腳轉現有格式；三張圖與章首標記完全沿用，不改圖片、metadata、其他章節、UI 或規則。

check、11 項單元測試、build、release gate 通過；四寬度三主題逐頁／滾動、腳註／繁簡／進度、精確暫存樹建置與 Pages 依 `.local/rules-ep02-fixed/` 及本輪最終回報確認，不提前宣稱發布成功。沿用作者本輪更新上線與整理流程授權，成功後只清理核對過的交付副本；既有文件差異安全排除且保留。


## 2026-11-06 EP.06〈菸癮〉上架

依作者本輪授權新增第六章及 Who Cares 胡凱兒〈菸癮〉MP3，驗證通過後直接 Commit／Push，沿用既有 Pages。正文完整逐位元採用指定稿，EP.01～05 原文不變；metadata 登錄 ep06、配歌與日期。本章無文化註解，以章節 culturalNotes:false 明確沿用原稿，建置仍保留其他章既有註解驗證。未改閱讀器、繁簡、介面或播放器。

來源保存於忽略的 `_archive/source-packages/chatgpt/2026-11-06/tainan-ep06/`，manifest 記大小、SHA-256 與正式對照。Markdown：ba42ba8eb958fda7d54bfa8a9c789902955f3c2dad00a4db42d7f719335746e2；MP3：a07af6923370177d6781a6ed8361e3fba400bc74fa08b09fbe302ee94983b6d8（8,234,977 bytes，瀏覽器解碼 343.061769 秒）。部署核對成功後僅清理根目錄兩份重複交付物，歸檔原件保留。

check、11 項單元測試及 release gate 通過；EP.06 四寬度三主題、滾動／逐頁、繁簡還原、進度重載、目錄前後章與 MP3 操作通過。EP.04／05、台南系列、六首歌曲切換、favicon 回歸及精確暫存樹獨立驗證依本輪 `.local/ep06/` 證據確認。寫入時尚未發布，不預先宣稱部署成功；最終 Commit、Actions／Pages SHA 與線上逐檔比對以本輪回報為準。既有五份工程文件未提交內容完整保留，排除於本次提交。iOS 實機未驗。


## 2026-11-06 EP.06 延伸聆聽位置修正

依作者指示將章首延伸聆聽移至正文後，使用前五章既有「## 延伸聆聽」格式，歌手與曲名不變。除移位及標題格式外正文不變，前五章、音檔、播放器與閱讀介面不改；更新末頁回歸預期。check（含 build）、11 項單元測試與 release gate 通過，四尺寸三主題逐頁／繁簡／進度／音樂及精確暫存樹依本輪驗證記錄確認。沿用本輪發布授權；寫入時尚待 Pages，最終結果另補記。既有文件差異保留且排除提交。

## 2026-11-06 《規矩》第三章〈凡事講個誠〉本地整合

附件 ZIP 已完成安全列目錄與隔離解壓：2 檔、總輸出 41,083 bytes；本批上限 10 檔、單檔 1 MiB、總量 2 MiB、壓縮比 100，適用純文字小包，無越界或特殊檔。ZIP SHA-256：046f170f28005dd9ddbecc0327ae3867de26315ee4877d2c172ac242b791ae88。定稿 35,426 bytes，SHA-256 c9e0503d2e7bb94f24000d9ae2e5f059bf68d6ab493bdf89d9bdab5f4fc0c95d，符合包內標示。

正式正文為 content/works/rules-are-dead-so-are-you/chapters/ep03.md，metadata 新增 ep03 並更新日期。六節正文逐字核對一致；僅將一則 Markdown 註腳轉為既有 sup.fn-ref／section.footnotes，移除註解區原分隔線與標題以免產生空白尾頁。無插圖，前兩章及其他作品未改。正式檔 SHA-256 cb392f4e5f7d22ecc762c4660725626fbf9bcf6b23172dda8fa4445182c8df50，Build 副本逐位元相同。

原 ZIP、定稿與 Prompt 已保存忽略的 _archive/source-packages/chatgpt/2026-11-06/rules-ep03/，manifest.json 逐檔校驗通過；附件原件保留，根目錄沒有新增交付副本。check（含 build）、11 項單元測試、release gate、workflow 通過。閱讀回歸證據與截圖在 .local/asset-intake/rules-ep03/；完整瀏覽器結果另補記。原有五份工程文件差異保留。僅本地整合，未 Commit／Push／部署，待作者預覽與明確發布授權；iOS 實機未驗。

第三章閱讀回歸完成：375／390／430／1440、dark／light／warm 共 12 組全部通過，含目錄、第二章下一章入口、返回第二章、六節、註腳點擊、繁簡原文還原、進度重載及逐頁至結尾；無空頁、溢出或 JavaScript 錯誤。初次測試的標題統計與初始化設定問題已修正，workflow 重建造成的一次讀取逾時於穩定建置後完整重跑通過。

## 2026-11-06 《規矩》角色視覺規則與正式插圖索引

依作者最新指示，本輪只整理第一、二章五張正式插圖路徑並建立 VISUAL_RULES_規矩是死的你也是.md，AGENTS.md 加入入口。規範已採用形象優先、五官與傷痕連續性、阿順及場景審查、候選圖待作者核准與既有資產目錄沿用。本輪未接收新圖、未搬移素材；未執行跨章視覺審查，不宣稱角色一致或指定唯一人物標準。正文、圖片、metadata 與既有未提交工作保持原狀；未 Commit／Push／部署。作者將先請 ChatGPT 重生第三章圖片，再交回審查。

本輪 npm run check（含建置與 4 項進度測試）通過；文件尾端多餘空行已修正，git diff --check 重新檢查。

## 2026-11-06 《規矩》第三章與雙插圖發布準備

作者明確授權第三章、看房／吃麵雙圖及本輪角色視覺規則驗證後 Commit／Push／Pages。衣長被遮擋，作者確認看起來為長衣，保留正文與原圖；金雞納霜經教育部辭典及中研院民初上海醫藥廣告研究核對為當時用語，非特定品牌，招牌保留。正式圖 ep03_rental_inspection.webp（1536×500）與 ep03_noodle_shop.webp（1536×516）按順序置章首，無損轉換並實測 RGB 像素一致，原 PNG 未改。排除圖標與註腳格式適配後正文與唯一定稿逐字相同。

兩張原 PNG 與 manifest／integration.json 保存於忽略的 _archive/source-packages/chatgpt/2026-11-06/rules-ep03-illustrations/，原下載檔保留。原圖 SHA-256：0ad323613b10aeb192b7d38bedcf076561262eb0a67479ab27499cbd834e014d、8f581d88874622604a101fd5b0c08d8e85adf3147b4bfba996e63ca03934b7d2。資產目錄新增的 rules-are-dead-so-are-you.rar 經只列目錄辨識為五張舊圖來源包，原位保留、不提交、不進 Build，未解壓或執行。前兩章、其他作品、閱讀器與播放器不改。

check（含 build）、11 項單元測試、release gate、workflow、favicon 通過；新章 375／390／430／1440 三主題、翻頁至結尾、滾動、兩圖解碼與比例／順序、註腳、繁簡還原、進度重載與前後章入口通過。既有 tests/release.mjs 固定三作品，現有四作品使原測試失敗；使用臨時副本從正式索引讀取作品數，其餘原斷言不變，390／1440／1720 回歸通過，原檔未改。初次無預覽服務的連線失敗已於啟動服務後重跑。iOS 實機未驗。

發布前 A 為本地第三章與雙圖，B origin/main 與 C 成功 Pages 均為 17c5ccf4a5f2b4873f52f0fd9983a4d6b9cbdaa3；無遠端分歧。既有五份歷史文件差異留工作區，僅暫存本任務新增章節／插圖／規則及相應文件增量。精確暫存樹將獨立 npm ci／check／test／build／release gate，並比對全份 dist；本段寫入時尚未發布，最終部署 SHA、Actions 與線上逐檔比對以本輪回報及 .local/rules-ep03-release/ 證據確認。

作者補充要求既有 release 測試隨實際作品更新：tests/release.mjs 已改從正式 dist/data/works.json 取得作品 ID，核對卡片數量及完整 ID 集合，其餘章節、繁簡與導航斷言保留。此更新取代前述僅執行臨時副本且原檔不改的處理。

## 2026-11-06 第三章吃麵圖修字版本採用

作者提供新的完整吃麵圖與兩張招牌局部參考，要求修正「大新綢緞莊／中國旅行社」。使用內建 imagegen 局部修字兩次；作者明確確認最後一版「字這樣可以了，直接 push」，依此採用第二次生成結果，不再改字、不使用程式覆字。保留人物場景的生成式編修不宣稱與輸入逐像素一致；只有生成 PNG → 正式 WebP 的 RGB 像素一致性已實測。

正式 ep03_noodle_shop.webp 更新為 1672×941，SHA-256 cdd3fa761e94c558717090865269ebf07af72eec2cb9eb6b4001fd0329a849e5；ep03.md 僅適配該圖 width／height，正文、看房圖、其他章節不改。原輸入、局部參考、兩次生成、舊正式圖與 approved-integration.json 保存於忽略的 _archive/source-packages/chatgpt/2026-11-06/rules-ep03-signs/，無唯一原件刪除。提示要求只修兩塊直式金字招牌、保留人物與構圖；最終採用依作者視覺確認，不宣稱生成字形機械校驗通過。

前次提交 4b6cf069b3ae53de9e464daa01a8483062d29300 已 Push，但 Actions 42170281824 的 deploy-pages 發布步驟逾時，建置成功；正式站仍為先前版本。此次沿既有工作流程用更新提交重新發布，不改部署設定、不 force Push。新版本 check（含 build）、11 項單元測試、release gate 已通過；閱讀／release／圖示回歸、精確暫存樹獨立建置及線上內容一致性依本輪證據核對，寫入時未提前宣稱部署成功。iOS 實機未驗。

## 2026-12-11 EP.08〈鹿〉正文與 Demo 音檔接收

- 唯一正文附件 `gemini-code-1796941078945.md`（13,847 bytes，SHA-256 `fe60df0cf7f5deffa4e13e5668a83f9ee70969a67bd4c9883777053fa46e4921`）逐位元存為 `content/works/tainan-youth-wind/chapters/ep08.md`。來源附件保留原處。
- 根目錄作者提供的 `告五人 Accusefive - 鹿 demo.mp3`（10,545,947 bytes，SHA-256 `baf5c583c4e0d75a46bb6e5e80bb76e0fddf3dc02139f6452277ee43ec1987f2`）複製至 `web/assets/music/deer-demo.mp3`，未重編碼。檔名及內嵌標題標示 Demo，ffprobe 實測 263.07 秒，與街聲原始頁標示的 4:22 相近。
- 兩份原件及 SHA-256 對照保存在忽略區 `_archive/source-packages/chatgpt/2026-12-11/tainan-ep08/`。比對來源、歸檔、正式檔與建置產物一致後，清理根目錄音檔副本。音檔與正文歌詞的公開使用權限待確認，僅完成本機預覽。

## 2026-12-11 作者指定的連結與註解調整

EP.08 依作者本輪指示將延伸聆聽改為 YouTube Demo 歌詞影片（zg7xZu0Sheg），新增 11 處註碼及章尾註解。移除註碼後的正文（含歌詞引用）與原件逐位元相同。調整後來源檔 SHA-256 為 `873ee6285d68ea6fdf6920ee897f4fb35f2663fe39133f4bf07c27272ada817c`，前記保留原始附件雜湊。

## 2026-12-11 EP.08 正式同步準備

發布版歌詞保留兩處 Markdown 強制換行，將行尾空格改為反斜線語法。原詞、標點及渲染換行一致。發布候選正文 SHA-256 為 `a850126ae2c2523682a05a5a943934f647c3a485706bca94ee7e19d2e19bb1ba`。

## 2026-12-15 台南少年追風記 EP.01、EP.03

由 Git 28cfba6 的原文重寫，無新增媒體。新稿 SHA-256 如下。

- ep01.md e3dc6545ed73f62449f7ccbb7ea6affce98688ad950d837ab03b201f65970161
- ep03.md a001b249864840e9115d25434c3018b78f2e211a4aa945c79b7929a6768a7075
