from pydantic import BaseModel, EmailStr, Field

class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=7, max_length=30)
    email: EmailStr | None = None
    concern: str = Field(min_length=2, max_length=160)
    preferredLocation: str = Field(min_length=2, max_length=80)
    message: str | None = Field(default=None, max_length=1200)

class InquiryResponse(BaseModel):
    id: str
    status: str
