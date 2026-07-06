from fastapi import APIRouter
from app.schemas.analysis_schema import InstagramCommentSchema, InstaSecuritySchema
from app.services.instagram_service import moderate_comment, simulate_instagram_scan

router = APIRouter(prefix="/instagram", tags=["Instagram"])

@router.post("/demo-comment")
def instagram_demo_comment(payload: InstagramCommentSchema):
    return moderate_comment(payload.comment)

@router.post("/security-scan")
def instagram_security(payload: InstaSecuritySchema):
    return simulate_instagram_scan(payload.instagram_id)
