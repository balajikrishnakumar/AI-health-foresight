from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.predict import router as predict_router
from app.routes.upload import router as upload_router
from app.routes.recommend import router as recommend_router
from app.routes import recommend

app = FastAPI(title="AI Health Risk & Drug Recommendation")

# ✅ CORS FIX (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend (localhost:8080)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict_router)
app.include_router(upload_router)
app.include_router(recommend_router)
app.include_router(recommend.router, tags=["Drug Recommendation"])


@app.get("/")
def root():
    return {"status": "Backend Running Successfully"}
