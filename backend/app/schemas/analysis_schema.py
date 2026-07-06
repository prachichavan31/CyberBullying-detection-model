from pydantic import BaseModel

class TextInputSchema(BaseModel):
    text: str
    user_id: str | None = None

class VoiceResultSchema(BaseModel):
    text: str
    user_id: str | None = None

class InstagramCommentSchema(BaseModel):
    comment: str
    user_id: str | None = None

class InstaSecuritySchema(BaseModel):
    instagram_id: str
    password: str
