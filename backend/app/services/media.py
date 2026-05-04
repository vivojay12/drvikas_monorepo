from app.core.settings import Settings

class CloudinaryMediaService:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.enabled = bool(settings.cloudinary_cloud_name and settings.cloudinary_api_key and settings.cloudinary_api_secret)
    def public_config(self) -> dict[str, str | bool | None]:
        return {'enabled': self.enabled, 'cloudName': self.settings.cloudinary_cloud_name}
