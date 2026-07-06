from fastapi import APIRouter
from app.database import analysis_collection

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/stats")
def get_dashboard_stats():
    all_data = list(analysis_collection.find())
    total = len(all_data)
    high = sum(1 for x in all_data if x.get("risk_level") == "High Risk")
    medium = sum(1 for x in all_data if x.get("risk_level") == "Medium Risk")
    low = sum(1 for x in all_data if x.get("risk_level") == "Low Risk")

    return {
        "total_analyses": total,
        "high_risk": high,
        "medium_risk": medium,
        "low_risk": low
    }
