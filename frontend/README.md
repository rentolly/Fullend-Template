# Frontend 開發說明

此目錄是模板的前端專案，使用 Next.js App Router 作為頁面與 routing 架構，搭配 React、TypeScript、Tailwind CSS 與 shadcn/ui 設定。初始化狀態不直接 import shadcn 元件，只保留最小首頁、theme provider 與 backend health check。

## 技術棧

- 框架: Next.js 16、App Router、React 19
- 語言: TypeScript
- 樣式: Tailwind CSS
- UI 元件來源: shadcn/ui
- 圖示: lucide-react
- 主題: next-themes
- 套件管理: pnpm

## 專案結構

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── _components/
│   │   │   └── health-check.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── common/
│   │   │   └── theme-provider.tsx
│   │   └── ui/
│   ├── hooks/
│   │   └── use-mobile.ts
│   └── lib/
│       ├── api.ts
│       └── utils.ts
├── package.json
├── pnpm-lock.yaml
└── tsconfig.json
```

## 主要目錄與檔案

- `src/app/layout.tsx`
  - 根 layout，掛載 theme provider。
- `src/app/page.tsx`
  - 初始化首頁。
- `src/app/_components/health-check.tsx`
  - 呼叫 backend `/api/health/`，顯示 API 是否可連線。
- `src/components/ui`
  - 保留 shadcn/ui 元件來源，供未來功能使用。
  - 初始化 starter 畫面目前不直接 import 這裡的元件。
- `src/components/common`
  - 跨功能共用元件與 provider。
- `src/hooks`
  - 跨頁面可重用 hook。
- `src/lib/api.ts`
  - 集中管理 API base URL 與 URL 建構。
- `src/lib/utils.ts`
  - 提供 `cn()` className 合併工具。

## 環境變數

- `NEXT_PUBLIC_API_BASE_URL`: frontend 呼叫 backend API 的 base URL。

Docker Compose 預設值：

```text
http://localhost:8000
```

請透過 `src/lib/api.ts` 建構 API URL，不要在元件內直接拼接 backend URL。

## API 與服務入口

- `/`: 初始化首頁。
- `HealthCheck`: 瀏覽器端呼叫 `GET /api/health/`，用來確認 backend 連線狀態。
- frontend dev server: http://localhost:3000

## Docker 啟動

只啟動 frontend 服務：

```powershell
docker compose up --build -d frontend
```

查看 log：

```powershell
docker compose logs -f frontend
```

## 本機啟動

不透過 Docker 時，先安裝依賴：

```powershell
pnpm install
```

啟動 dev server：

```powershell
pnpm dev
```

## 檢查指令

```powershell
pnpm lint
pnpm type-check
pnpm build
```

## 開發約定

- 初始化 starter 畫面先不要直接使用 shadcn 元件。
- 新功能優先放在 `src/app/_components/<feature>/`。
- 跨頁面重用後，再提升到 `src/components/common`。
- 需要 UI primitive 時，優先使用 `src/components/ui` 既有 shadcn 元件。
- 需要新增 shadcn 元件時，從 `frontend/` 執行官方 CLI：`pnpm dlx shadcn@latest add <component>`。
- 需要查 shadcn 元件用法或組合方式時，使用：`pnpm dlx shadcn@latest docs <component>`。
- API URL 統一透過 `src/lib/api.ts`。
- 新增環境變數時，同步更新根目錄 `.env.example` 與相關 README。
