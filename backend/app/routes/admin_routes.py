from fastapi import APIRouter
from app.database import analysis_collection, users_collection

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/reports")
def admin_reports():
    total_users = users_collection.count_documents({})
    total_analyses = analysis_collection.count_documents({})
    high_risk_cases = analysis_collection.count_documents({"risk_level": "High Risk"})

    return {
        "total_users": total_users,
        "total_analyses": total_analyses,
        "high_risk_cases": high_risk_cases
    }
