# Backend 開發說明

此目錄是模板的 Django 後端專案，使用 `uv` 管理 Python 依賴，預設連接 PostgreSQL。初始化狀態只提供最小的 `core` app 與 health API，方便新專案從乾淨基礎開始擴充。

## 技術棧

- 框架: Django 6
- 語言: Python 3.12+
- 資料庫: PostgreSQL
- 套件管理: uv
- production server: gunicorn
- 設定管理: environment variables

## 專案結構

```text
backend/
├── config/
│   ├── settings.py              # 環境變數與 Django 設定
│   ├── urls.py                  # URL routing 入口
│   ├── asgi.py                  # ASGI 入口
│   ├── wsgi.py                  # WSGI 入口
│   └── cors_middleware.py       # 簡易 CORS middleware
├── core/
│   ├── apps.py                  # Django app config
│   ├── tests.py                 # health API 測試
│   ├── urls.py                  # core app routes
│   └── views.py                 # health API view
├── manage.py                    # Django CLI 入口
├── pyproject.toml               # Python 依賴設定
├── uv.lock                      # uv lockfile
├── Dockerfile                   # 開發環境 image
└── Dockerfile.prod              # production-like image
```

## 主要目錄與檔案

- `config/settings.py`
  - 集中管理 Django 設定，主要由環境變數驅動。
- `config/urls.py`
  - 專案層級 URL routing。
- `config/cors_middleware.py`
  - 依 `FRONTEND_ORIGIN` 控制 `/api/` CORS header。
- `core/views.py`
  - 提供 `GET /api/health/`。
- `core/tests.py`
  - 驗證 health API 可正常回應。
- `pyproject.toml`
  - backend Python 依賴設定。
- `uv.lock`
  - backend 鎖檔。

## 環境變數

backend 透過根目錄 `.env` 讀取設定。Docker Compose 會自動載入該檔案。

必要變數：

- `SECRET_KEY`
- `DEBUG`
- `ALLOWED_HOSTS`
- `FRONTEND_ORIGIN`
- `DB_ENGINE`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST`
- `DB_PORT`

PostgreSQL container 相關變數：

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`

### 建立 Django SECRET_KEY

本機已安裝 backend 依賴時，可在 `backend/` 目錄執行：

```powershell
uv run python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

將輸出的字串填入根目錄 `.env`，並使用單引號包起來：

```text
SECRET_KEY='<generated-secret-key>'
```

正式環境請每個部署環境使用不同的 `SECRET_KEY`，且不要提交 `.env`。

## API 與服務入口

初始化狀態只保留 health endpoint：

```text
GET /api/health/
```

回應範例：

```json
{
  "status": "ok",
  "service": "backend"
}
```

backend dev server: http://localhost:8000

新增 API 時，建議為每個 domain 建立獨立 Django app，並在 `config/urls.py` 掛載清楚的 URL prefix。

## Docker 啟動

只啟動 backend 服務：

```powershell
docker compose up --build -d backend
```

查看 log：

```powershell
docker compose logs -f backend
```

## 本機啟動

不透過 Docker 時，請先設定與 `.env.example` 相同的環境變數，再安裝依賴：

```powershell
uv sync
```

執行 migration 並啟動 server：

```powershell
uv run python manage.py migrate
uv run python manage.py runserver
```

## 檢查指令

```powershell
uv run python manage.py check
uv run python manage.py test
```

Docker 內執行：

```powershell
docker compose exec backend uv run python manage.py check
docker compose exec backend uv run python manage.py test
```

## 開發約定

- 不要把 domain logic 放進 `config/`。
- 新功能請建立獨立 Django app，並明確加入 `INSTALLED_APPS`。
- 公開 API routes 由 `config/urls.py` 統一掛載。
- 新增資料模型後，請建立 migration 並補上測試。
- 新增環境變數時，同步更新根目錄 `.env.example` 與相關 README。
