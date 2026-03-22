from fastapi import APIRouter, HTTPException
from bson import ObjectId
from database import dishes_collection
from models import DishCreate, DishUpdate, DishOut
from typing import Optional
import os
from pathlib import Path
from urllib.parse import urlparse

router = APIRouter()

UPLOAD_DIR = Path(__file__).resolve().parent.parent / "uploads"


def serialize_dish(doc):
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "description": doc["description"],
        "price": doc["price"],
        "category": doc["category"],
        "image": doc.get("image"),
        "available": doc.get("available", True),
    }


@router.get("", response_model=list[DishOut])
async def get_dishes(category: Optional[str] = None):
    query = {}
    if category and category != "All":
        query["category"] = category
    dishes = []
    async for doc in dishes_collection.find(query):
        dishes.append(serialize_dish(doc))
    return dishes


@router.get("/{dish_id}", response_model=DishOut)
async def get_dish(dish_id: str):
    if not ObjectId.is_valid(dish_id):
        raise HTTPException(status_code=400, detail="Invalid dish ID")
    doc = await dishes_collection.find_one({"_id": ObjectId(dish_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Dish not found")
    return serialize_dish(doc)


@router.post("", response_model=DishOut)
async def create_dish(dish: DishCreate):
    doc = dish.model_dump()
    result = await dishes_collection.insert_one(doc)
    created = await dishes_collection.find_one({"_id": result.inserted_id})
    return serialize_dish(created)


@router.put("/{dish_id}", response_model=DishOut)
async def update_dish(dish_id: str, dish: DishUpdate):
    if not ObjectId.is_valid(dish_id):
        raise HTTPException(status_code=400, detail="Invalid dish ID")
    update_data = {k: v for k, v in dish.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    await dishes_collection.update_one(
        {"_id": ObjectId(dish_id)}, {"$set": update_data}
    )
    updated = await dishes_collection.find_one({"_id": ObjectId(dish_id)})
    if not updated:
        raise HTTPException(status_code=404, detail="Dish not found")
    return serialize_dish(updated)


@router.delete("/{dish_id}")
async def delete_dish(dish_id: str):
    if not ObjectId.is_valid(dish_id):
        raise HTTPException(status_code=400, detail="Invalid dish ID")
    doc = await dishes_collection.find_one({"_id": ObjectId(dish_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Dish not found")
    if doc.get("image"):
        image_value = doc["image"]
        parsed_path = urlparse(image_value).path if image_value.startswith(("http://", "https://")) else image_value
        image_filename = Path(parsed_path).name
        image_path = UPLOAD_DIR / image_filename
        if image_path.exists():
            os.remove(image_path)
    await dishes_collection.delete_one({"_id": ObjectId(dish_id)})
    return {"message": "Dish deleted successfully"}
