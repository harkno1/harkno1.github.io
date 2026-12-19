# 美食看這裡 — 靜態網站版

把舊 Blogger 部落格 [harkno1.blogspot.com](https://harkno1.blogspot.com/)（「美食看這裡」，就是愛吃...就是喜歡拍....，作者 Tse Wen）完整搬移成的純靜態網站，可直接部署到 GitHub Pages（免費）。

- 文章：332 篇（2006–2013），含標題、日期、標籤、完整內文與照片
- 分類標籤：60 個；照片共 4,520 張（仍託管在 Google 圖片伺服器，見下方限制）

## 功能

- 首頁文章卡片（封面圖、日期、地區、照片數、摘要、標籤）
- 全文搜尋（標題＋內文＋標籤），搜尋/篩選條件會寫進網址，可分享
- 依年份、標籤篩選；熱門標籤快捷按鈕；新舊排序；載入更多
- 🎲 隨機一篇
- 每篇文章獨立頁面：完整內文、點圖放大（lightbox）、上一篇/下一篇、相關文章
- 有地址的文章（256 篇）附 Google 地圖連結；有電話的（39 篇）附一鍵撥號
- 深色模式切換（會記住偏好）、回到頂部、手機響應式版面
- 俏皮溫馨手帳風版面（2026-12-19 改版）：奶油底色＋圓點背景、橘/粉/焦糖配色、圓角貼紙卡片、虛線邊框、微傾斜標籤、圓潤字體；深色模式為暖棕底
- 每篇文章底部有 giscus 留言區（見下方「留言功能」）
- `redirects.json`：332 篇舊 Blogger 網址 → 新站路徑對照表

## 檔案結構

```
index.html          首頁
404.html            找不到頁面
.nojekyll           讓 GitHub Pages 直接 serve 靜態檔案
redirects.json      舊網址對照表
assets/style.css    版面樣式（含深色模式）
assets/common.js    深色模式、回到頂部、點圖放大
assets/app.js       首頁搜尋/篩選/卡片渲染
assets/posts.js     332 篇文章資料（標題、日期、標籤、摘要、全文搜尋文字、地址、電話）
posts/*.html        每篇文章的完整頁面（332 個）
```

不需要任何 build 工具，整個資料夾就是網站本身。

## 部署到 GitHub Pages（免費）

1. 到 [github.com](https://github.com/) 註冊/登入帳號。
2. 建立新 repository，例如取名 `harkno1-blog`（Public）。
   - 若取名 `<你的帳號>.github.io`，網址會是 `https://<你的帳號>.github.io/`
   - 其他名稱網址會是 `https://<你的帳號>.github.io/harkno1-blog/`
3. 把這個資料夾的全部檔案上傳到 repo：
   - 網頁版：repo 頁面 → **Add file → Upload files**，把檔案拖進去 → Commit。
     （檔案較多，拖曳上傳時請連同 `posts/`、`assets/` 資料夾一起拖，保留結構）
   - 或用 git：
     ```bash
     cd site
     git init && git add . && git commit -m "美食看這裡搬移上線"
     git branch -M main
     git remote add origin https://github.com/<你的帳號>/harkno1-blog.git
     git push -u origin main
     ```
4. repo → **Settings → Pages** → Source 選 **Deploy from a branch**，Branch 選 `main` / `(root)` → Save。
5. 等 1–2 分鐘，Pages 頁面會顯示網站網址，點開確認即可。

之後要改版面或加文章，改完檔案 push（或網頁上傳覆蓋）就會自動更新。

## 之後怎麼發新文章

靜態網站沒有後台。加一篇新文章需要：
1. 在 `posts/` 新增一個 HTML（複製任一篇改標題、日期、內文即可），
2. 在 `assets/posts.js` 的陣列最前面加一筆對應資料（slug、title、date、tags、cover、excerpt、text…）。

或者直接把新文章內容交給麻糬（Muse）代為產生並更新。

## 留言功能（giscus）

每篇文章底部嵌入 [giscus](https://giscus.app/) 留言區，留言存在本 repo 的 GitHub Discussions（分類 General，以文章路徑 pathname 對應），主題會跟隨站上深/淺色模式切換，介面語言 zh-TW。訪客需用 GitHub 帳號登入才能留言。

**啟用前需 repo 擁有者本人完成一次安裝**（無法代裝）：

1. 打開 <https://github.com/apps/giscus>，按 **Install**。
2. 選擇帳號 `harkno1`，Repository access 選 **Only select repositories** → 勾選 `harkno1/harkno1.github.io`（或 All repositories）。
3. 按 **Install** 完成授權。之後文章頁留言區即可正常讀取與留言（第一次有人留言時會自動在 Discussions 建立對應討論串）。

設定值（寫在每篇 `posts/*.html` 的 giscus script 標籤）：`data-repo="harkno1/harkno1.github.io"`、`data-category="General"`、`data-mapping="pathname"`。

## 已知限制

- **照片仍託管在 Google**（blogger.googleusercontent.com 等）：這樣 repo 只有約 5 MB、部署快；但若日後 Google 刪除舊 Blogger 相簿，照片會失效。要完全自有化需把 4,520 張圖下載進 repo（體積會大很多）。
- **舊留言未搬移**：舊站共 24 則留言不在文章 feed 內，未一併搬移；每篇文章頁有「原文（Blogger）」連結可回舊站看。新站留言改用 giscus（見上方），與舊留言是兩套系統。
- **舊網址轉址**：GitHub Pages 不支援伺服器端 301 轉址，`redirects.json` 是對照表；舊連結仍指向 Blogger。若日後綁自訂網域並改用 Cloudflare Pages，可用這份對照表做真正的轉址。
- 少數早期文章的地址/電話格式不一，自動擷取可能漏掉或不完整（地址 256 篇、電話 39 篇有擷取到）。
- 2 篇文章本身沒有照片，卡片會顯示 🍜 佔位圖。
