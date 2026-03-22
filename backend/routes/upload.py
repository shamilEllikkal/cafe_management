import uuid
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, Request

router = APIRouter()

UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_image(request: Request, file: UploadFile = File(...)):
    ext = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    filename = f"{uuid.uuid4()}.{ext}"
    filepath = UPLOAD_DIR / filename

    content = await file.read()
    with open(filepath, "wb") as f:
        f.write(content)

    image_path = f"/uploads/{filename}"
    base_url = str(request.base_url).rstrip("/")
    return {"filename": filename, "url": f"{base_url}{image_path}"}
