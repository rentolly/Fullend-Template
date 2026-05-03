# Project Template

這是一個乾淨的全端開發模板，適合快速開始新的 Web 專案。模板包含 Next.js frontend、Django backend、PostgreSQL、Docker Compose、`uv` 與 `pnpm`，並預設提供最小可跑的 health API 與首頁。

## 技術棧

- frontend: Next.js 16、App Router、React 19、TypeScript、Tailwind CSS、shadcn/ui
- backend: Django 6、Python 3.12、uv、PostgreSQL
- database: PostgreSQL 16
- dev infra: Docker Compose、CloudBeaver
- package manager: frontend 使用 `pnpm`，backend 使用 `uv`

## README 導覽

- frontend 開發與架構說明：[`frontend/README.md`](frontend/README.md)
- backend 開發與架構說明：[`backend/README.md`](backend/README.md)
- AI agent 維護交接文件：[`AGENTS.md`](AGENTS.md)

## 專案結構

```text
Template/
├── frontend/                 # Next.js 前端
├── backend/                  # Django 後端 API
├── docs/
│   ├── human/                # 開發者與操作者文件
│   └── agent/                # AI agent 維護文件
├── docker-compose.yml        # 開發環境設定
├── docker-compose.prod.yml   # production-like 環境設定
└── .env.example              # 環境變數範本
```

## 快速開始

### 1. 建立環境變數檔

```powershell
Copy-Item .env.example .env
```

依新專案調整 `.env`：

- `PROJECT_NAME`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `SECRET_KEY`
- `NEXT_PUBLIC_API_BASE_URL`

產生 Django `SECRET_KEY`：

```powershell
cd backend
uv run python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

將輸出的字串填入 `.env` 的 `SECRET_KEY`，並使用單引號包起來：

```text
SECRET_KEY='<generated-secret-key>'
```

### 2. 啟動開發環境

```powershell
docker compose up --build -d
```

### 3. 開啟服務

- frontend: http://localhost:3000
- backend health API: http://localhost:8000/api/health/
- PostgreSQL: localhost:5432
- CloudBeaver: http://localhost:8978

## 常用指令

```powershell
# 啟動或重建所有服務
docker compose up --build -d

# 查看服務狀態
docker compose ps

# 查看服務 log
docker compose logs -f

# 停止服務
docker compose down
```

## Production-like 啟動

正式環境前請先更新 `.env` 的 secret、資料庫密碼與允許的 host。

```powershell
docker compose -f docker-compose.prod.yml up --build -d
```

常用指令：

```powershell
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml logs -f
docker compose -f docker-compose.prod.yml down
```

## 初始化狀態

模板只保留新專案開發所需內容：

- `frontend/src/app/page.tsx`: 最小首頁
- `frontend/src/app/_components/health-check.tsx`: backend health API 狀態檢查
- `frontend/src/lib/api.ts`: frontend API URL 建構工具
- `backend/core/views.py`: `/api/health/` endpoint
- `backend/config/settings.py`: 以環境變數管理 Django 與 database 設定

新增功能時，請先建立清楚的 feature boundary，再逐步補上資料模型、API contract、頁面與測試。

## 開發文件

- 開發流程：[`docs/human/development.md`](docs/human/development.md)
- Agent 專案地圖：[`docs/agent/project-map.md`](docs/agent/project-map.md)
