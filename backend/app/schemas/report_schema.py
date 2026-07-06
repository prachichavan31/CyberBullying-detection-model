from pydantic import BaseModel

class ReportSchema(BaseModel):
    total_users: int
    total_analyses: int
    high_risk_cases: int
