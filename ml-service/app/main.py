from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import matching
from app.models.ngo_matcher import NgoMatcher

app = FastAPI(title='ResQFood ML Service')

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(matching.router, prefix="/api")

@app.get("/")
def health_check():
    return {"status": "healthy", "service": "ResQFood ML Service"}

@app.get("/api/model-info")
def get_model_info():
    matcher = NgoMatcher()
    if matcher.ready:
        return matcher.metadata
    return {"status": "Model not trained yet."}
