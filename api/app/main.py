from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import admin, auth, bookings, dashboard, enquiries, projects, services, testimonials

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Sharma Interior API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(services.router)
app.include_router(enquiries.router)
app.include_router(testimonials.router)
app.include_router(bookings.router)
app.include_router(dashboard.router)
app.include_router(admin.router)


@app.get("/api/health")
def health():
    return {"status": "ok"}
