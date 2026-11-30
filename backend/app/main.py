
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Ungal Nanban AI API",
    description="Tamil Nadu Government Schemes and Financial Guidance Assistant",
    version="1.0.0",
)

allowed_origins = os.getenv(
    "FRONTEND_URLS",
    "http://localhost:8080,http://localhost:5173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.get("/", tags=["System"])
async def root():
    return {
        "name": "Ungal Nanban AI",
        "message": "Welcome to Ungal Nanban AI API",
        "version": "1.0.0",
        "documentation": "/docs",
    }


@app.get("/health", tags=["System"])
async def health_check():
    return {
        "status": "healthy",
        "service": "ungal-nanban-ai-api",
    }
