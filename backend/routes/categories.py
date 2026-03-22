from fastapi import APIRouter, HTTPException
from bson import ObjectId
from database import categories_collection
from models import CategoryCreate, CategoryUpdate, CategoryOut

router = APIRouter()


def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


@router.get("", response_model=list[CategoryOut])
async def list_categories():
    docs = []
    async for doc in categories_collection.find():
        docs.append(serialize(doc))
    return docs


@router.post("", response_model=CategoryOut, status_code=201)
async def create_category(data: CategoryCreate):
    existing = await categories_collection.find_one({"name": data.name})
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")
    result = await categories_collection.insert_one(data.model_dump())
    doc = await categories_collection.find_one({"_id": result.inserted_id})
    return serialize(doc)


@router.put("/{category_id}", response_model=CategoryOut)
async def update_category(category_id: str, data: CategoryUpdate):
    updates = {k: v for k, v in data.model_dump().items() if v is not None}
    if not updates:
        raise HTTPException(status_code=400, detail="No fields to update")
    result = await categories_collection.update_one(
        {"_id": ObjectId(category_id)}, {"$set": updates}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    doc = await categories_collection.find_one({"_id": ObjectId(category_id)})
    return serialize(doc)


@router.delete("/{category_id}")
async def delete_category(category_id: str):
    result = await categories_collection.delete_one({"_id": ObjectId(category_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"message": "Category deleted"}
