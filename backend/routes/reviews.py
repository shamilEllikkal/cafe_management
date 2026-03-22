from fastapi import APIRouter, HTTPException
from bson import ObjectId
from datetime import datetime
from database import reviews_collection
from models import ReviewCreate, ReviewOut

router = APIRouter()


def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


@router.get("", response_model=list[ReviewOut])
async def list_reviews(dish_id: str | None = None):
    query = {"dish_id": dish_id} if dish_id else {}
    docs = []
    async for doc in reviews_collection.find(query).sort("created_at", -1):
        docs.append(serialize(doc))
    return docs


@router.post("", response_model=ReviewOut, status_code=201)
async def create_review(data: ReviewCreate):
    if not (1 <= data.rating <= 5):
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    existing = await reviews_collection.find_one(
        {"dish_id": data.dish_id, "user_id": data.user_id}
    )
    if existing:
        raise HTTPException(status_code=400, detail="You have already reviewed this dish")
    payload = data.model_dump()
    payload["created_at"] = datetime.utcnow()
    result = await reviews_collection.insert_one(payload)
    doc = await reviews_collection.find_one({"_id": result.inserted_id})
    return serialize(doc)


@router.delete("/{review_id}")
async def delete_review(review_id: str):
    result = await reviews_collection.delete_one({"_id": ObjectId(review_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Review not found")
    return {"message": "Review deleted"}
