from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from app.api.router import router
from app.core.settings import get_settings

settings = get_settings()
app = FastAPI(title=settings.app_name)
app.add_middleware(CORSMiddleware, allow_origins=[settings.frontend_origin, 'http://localhost:4173', 'http://localhost:5173'], allow_credentials=True, allow_methods=['*'], allow_headers=['*'])
app.include_router(router)

frontend_dist = Path(__file__).resolve().parents[2] / 'frontend' / 'dist'
if frontend_dist.exists():
    app.mount('/assets', StaticFiles(directory=frontend_dist / 'assets'), name='assets')
    app.mount('/vendor', StaticFiles(directory=frontend_dist / 'vendor'), name='vendor')
    favicon = frontend_dist / 'favicon.svg'
    @app.get('/favicon.svg', include_in_schema=False)
    def favicon_route():
        return FileResponse(favicon)
    @app.get('/{full_path:path}', include_in_schema=False)
    def spa(full_path: str):
        target = frontend_dist / full_path
        if target.exists() and target.is_file():
            return FileResponse(target)
        return FileResponse(frontend_dist / 'index.html')
