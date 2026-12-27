from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.learners import router as learners_router

app = FastAPI(
    title="Bluee API",
    description="Learning and assessment platform",
    version="1.2.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(learners_router)