from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path
from routes import auth, dishes, orders, upload, categories, reviews

app = FastAPI(title="Cafe Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

app.include_router(auth.router,        prefix="/api/auth",       tags=["Auth"])
app.include_router(dishes.router,      prefix="/api/dishes",     tags=["Dishes"])
app.include_router(orders.router,      prefix="/api/orders",     tags=["Orders"])
app.include_router(upload.router,      prefix="/api",            tags=["Upload"])
app.include_router(categories.router,  prefix="/api/categories", tags=["Categories"])
app.include_router(reviews.router,     prefix="/api/reviews",    tags=["Reviews"])


@app.get("/")
async def root():
    return {"message": "Cafe Management API is running"}
