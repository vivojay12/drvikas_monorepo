import json
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from app.core.settings import Settings

class FirestoreInquiryStore:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.enabled = bool(settings.firebase_project_id and settings.firestore_rest_endpoint)
    def save(self, payload: dict[str, Any]) -> str:
        inquiry_id = str(uuid.uuid4())
        document = {'id': inquiry_id, 'createdAt': datetime.now(timezone.utc).isoformat(), **payload}
        if self.enabled:
            # Production hook: send document to a Firestore REST endpoint configured by infrastructure.
            # Local builds avoid network writes and fall back to append-only JSONL persistence.
            pass
        path = Path(self.settings.local_inquiry_dir)
        path.mkdir(parents=True, exist_ok=True)
        with (path / 'inquiries.jsonl').open('a', encoding='utf-8') as handle:
            handle.write(json.dumps(document, ensure_ascii=False) + '\n')
        return inquiry_id
