from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = 'Brain and Spine Neuro Centre API'
    environment: str = 'local'
    frontend_origin: str = 'http://localhost:5173'
    require_production_env: bool = False
    firebase_project_id: str | None = None
    firebase_service_account_json: str | None = None
    firestore_rest_endpoint: str | None = None
    cloudinary_cloud_name: str | None = None
    cloudinary_api_key: str | None = None
    cloudinary_api_secret: str | None = None
    local_inquiry_dir: str = 'local_data'
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')
    def validate_runtime(self) -> None:
        if not self.require_production_env:
            return
        missing = []
        for key in ['firebase_project_id', 'cloudinary_cloud_name', 'cloudinary_api_key', 'cloudinary_api_secret']:
            if not getattr(self, key): missing.append(key.upper())
        if missing:
            raise RuntimeError('Missing critical production environment variables: ' + ', '.join(missing))

@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.validate_runtime()
    return settings
