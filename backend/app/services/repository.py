from app.data.content import SITE_DATA

def get_site_data() -> dict:
    return SITE_DATA

def get_service(slug: str) -> dict | None:
    for service in SITE_DATA['services']:
        if service['slug'] == slug or service['legacyPath'].strip('/') == slug:
            return service
    return None
