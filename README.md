# 恩景堂網上崇拜

2026 年 7 月 26 日網上主日崇拜網站，內容包括：

- YouTube 證道
- 崇拜投影片（PDF／PPTX）
- 崇拜程序表（PDF／DOCX）
- 崇拜報到與同行人數
- 代禱事項
- 教牧統計頁

## 本機檢查

```bash
npm install
npm run build
```

## Cloudflare 部署

此專案使用 Cloudflare Worker、靜態資源及 D1 資料庫。

1. 在 Cloudflare 建立一個 D1 database，名稱可用 `yan-king-worship-db`。
2. 執行 `npm run build`。
3. 在 `dist/server/wrangler.json` 把 D1 的 `database_name` 及
   `database_id` 改成 Cloudflare 顯示的實際值。
4. 在 Cloudflare 設定 secret：`ADMIN_KEY`。
5. 執行：

```bash
npx wrangler deploy --config dist/server/wrangler.json
```

6. 把 `drizzle/0000_chief_zarek.sql` 套用到 D1 database，建立報到及代禱資料表。

管理頁路徑為 `/admin`。
