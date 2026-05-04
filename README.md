# Dr. Vikas Kathuria Production Website Monorepo

A production-oriented React + FastAPI monorepo for a high-trust neurosurgery and spine-care homepage. The project preserves the site information architecture and public facts while replacing the presentation with a disciplined institutional interface.

## Structure

```text
root/
  frontend/   Vite + React + TypeScript application
  backend/    FastAPI API with Firestore and Cloudinary integration points
```

## Development

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Build and preview:

```bash
cd frontend
npm run build
npm run preview
```

### Backend

```bash
cd backend
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

Run tests:

```bash
cd backend
python -m pytest -q
```

## Environment

Copy `.env.example` files before deployment.

Frontend:

```bash
cp frontend/.env.example frontend/.env
```

Backend:

```bash
cp backend/.env.example backend/.env
```

The backend starts locally without Firestore or Cloudinary credentials. Inquiries are saved to `backend/local_data/inquiries.jsonl` when Firestore is not configured. Set `REQUIRE_PRODUCTION_ENV=true` in production to enforce critical service credentials.

## Production

```bash
docker build -t dr-vikas-kathuria-site .
docker run --env-file backend/.env -p 8000:8000 dr-vikas-kathuria-site
```

The backend serves the built frontend and exposes API endpoints under `/api`.

## API

- `GET /api/health`
- `GET /api/site`
- `GET /api/services`
- `GET /api/services/{slug}`
- `GET /api/locations`
- `GET /api/articles`
- `GET /api/reviews`
- `POST /api/inquiries`
