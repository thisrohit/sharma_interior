# Sharma Interior

Full-stack interior design studio site.

- `api/` — FastAPI + SQLAlchemy + SQLite backend
- `web/` — React 18 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion frontend

## Run it

Backend (terminal 1):

```bash
cd api
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt   # Windows
.venv/Scripts/python seed.py                              # creates sqlite db + demo data
.venv/Scripts/python -m uvicorn app.main:app --reload --port 8000
```

Frontend (terminal 2):

```bash
cd web
npm install
npm run dev   # http://localhost:5173 (proxies /api -> :8000)
```

## Demo accounts

- Admin: `admin@sharmainterior.com` / `admin123`
- Any new signup works for the client portal.

## API docs

Swagger UI: http://localhost:8000/docs

## Notes

- DB is SQLite at `api/sharma.db` (created by `create_all` on startup; `seed.py` adds demo content).
- Production: set `SECRET_KEY` via `api/.env`, swap SQLite for Postgres (`DATABASE_URL`), and add Alembic migrations.
- Admin endpoints live under `/api/admin/*` and require `role=admin`.
