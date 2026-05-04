# Backend

FastAPI backend with APIRouter-based API structure. Firestore and Cloudinary are integrated as production service adapters with graceful local fallbacks.

Local startup does not require Firestore or Cloudinary credentials. Set `REQUIRE_PRODUCTION_ENV=true` to enforce production credentials before startup.
