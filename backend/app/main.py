from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import auth, student, instructor, ml
from .utils.settings import get_settings
from .utils.db import Base, engine


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="LearnPulse AI – Concept Drift Detection System",
        version="1.0.0",
        description="Detect behavioral changes in student learning patterns and provide insights to instructors.",
    )

    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Create tables (simple auto-create for local/dev)
    Base.metadata.create_all(bind=engine)

    # Routers
    app.include_router(auth.router, prefix="/auth", tags=["auth"])
    app.include_router(student.router, prefix="/student", tags=["student"])
    app.include_router(instructor.router, prefix="/instructor", tags=["instructor"])
    app.include_router(ml.router, prefix="/ml", tags=["ml"])

    return app


app = create_app()


@app.get("/health", tags=["system"])
def health_check():
    return {"status": "ok"}

