from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    assert client.get('/api/health').json() == {'status': 'ok'}

def test_site_payload_has_required_content():
    data = client.get('/api/site').json()
    assert data['doctor']['name'] == 'Dr. Vikas Kathuria'
    assert len(data['services']) >= 10
    assert any(item['slug'] == 'brain-tumor-treatment' for item in data['services'])

def test_inquiry_flow(tmp_path, monkeypatch):
    response = client.post('/api/inquiries', json={'name':'Patient Name','phone':'9999999999','email':'patient@example.com','concern':'Back Pain Treatment','preferredLocation':'hisar','message':'Need consultation'})
    assert response.status_code == 201
    assert response.json()['status'] == 'received'
