# Development Guide

## Audience

此文件給使用模板建立新專案的開發者。

## Getting Started

需要先安裝 Docker Desktop。若要不透過 Docker 執行，也需要本機安裝 Node.js 22、pnpm、Python 3.12 與 uv。

建立環境檔：

```powershell
Copy-Item .env.example .env
```

啟動完整開發環境：

```powershell
docker compose up --build -d
```

## Common Workflows

Frontend 開發：

```powershell
cd frontend
pnpm install
pnpm dev
```

Backend 開發：

```powershell
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py runserver
```

檢查品質：

```powershell
cd frontend
pnpm lint
pnpm type-check
pnpm build
```

```powershell
cd backend
uv run python manage.py test
```

## Configuration

`.env.example` 是環境變數契約。新增設定時，同步更新 `.env.example` 與文件。

重要變數：

- `PROJECT_NAME`: Docker container name 前綴。
- `SECRET_KEY`: Django secret，正式環境必須換成強隨機值。
- `FRONTEND_ORIGIN`: backend 允許的 frontend origin。
- `NEXT_PUBLIC_API_BASE_URL`: browser 端呼叫 backend 的 base URL。
- `DB_*`: Django database connection。

建立 Django `SECRET_KEY`：

```powershell
cd backend
uv run python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

將輸出的字串填入根目錄 `.env` 的 `SECRET_KEY`，並使用單引號包起來：

```text
SECRET_KEY='<generated-secret-key>'
```

Django 產生的 key 可能包含 `$`。若沒有用單引號，Docker Compose 會把 `$name` 誤判成環境變數並顯示 `variable is not set` 警告。正式環境請每個部署環境使用不同值，且不要提交 `.env`。

## Troubleshooting

若 backend 無法連上資料庫，先檢查：

```powershell
docker compose ps
docker compose logs postgres
docker compose logs backend
```

若 frontend API health 顯示離線，確認 `NEXT_PUBLIC_API_BASE_URL` 指向瀏覽器可連到的 backend URL，預設是 `http://localhost:8000`。

## Related Docs

- [../../README.md](../../README.md)
- [../../AGENTS.md](../../AGENTS.md)
