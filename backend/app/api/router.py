from fastapi import APIRouter, HTTPException
from app.core.settings import get_settings
from app.models.schemas import InquiryCreate, InquiryResponse
from app.services.firestore_client import FirestoreInquiryStore
from app.services.media import CloudinaryMediaService
from app.services.repository import get_service, get_site_data

router = APIRouter(prefix='/api')

@router.get('/health')
def health() -> dict[str, str]:
    return {'status': 'ok'}

@router.get('/site')
def site() -> dict:
    payload = get_site_data().copy()
    payload['media'] = CloudinaryMediaService(get_settings()).public_config()
    return payload

@router.get('/services')
def services() -> list[dict]:
    return get_site_data()['services']

@router.get('/services/{slug}')
def service(slug: str) -> dict:
    found = get_service(slug)
    if not found:
        raise HTTPException(status_code=404, detail='Service not found')
    return found

@router.get('/locations')
def locations() -> list[dict]:
    return get_site_data()['locations']

@router.get('/articles')
def articles() -> list[dict]:
    return get_site_data()['articles']

@router.get('/reviews')
def reviews() -> list[dict]:
    return get_site_data()['reviews']

@router.post('/inquiries', response_model=InquiryResponse, status_code=201)
def create_inquiry(payload: InquiryCreate) -> InquiryResponse:
    store = FirestoreInquiryStore(get_settings())
    inquiry_id = store.save(payload.model_dump())
    return InquiryResponse(id=inquiry_id, status='received')
