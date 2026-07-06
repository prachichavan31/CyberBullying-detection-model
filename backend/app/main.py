from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.auth_routes import router as auth_router
from app.routes.analysis_routes import router as analysis_router
from app.routes.instagram_routes import router as instagram_router
from app.routes.dashboard_routes import router as dashboard_router
from app.routes.admin_routes import router as admin_router

app = FastAPI(title="Cyberbullying Detection System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(analysis_router)
app.include_router(instagram_router)
app.include_router(dashboard_router)
app.include_router(admin_router)

@app.get("/")
def root():
    return {"message": "Cyberbullying Detection System API is running"}


