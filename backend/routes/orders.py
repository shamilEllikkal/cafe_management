from fastapi import APIRouter, HTTPException
from bson import ObjectId
from database import orders_collection
from models import OrderCreate, OrderOut, OrderStatusUpdate
from typing import Optional
from datetime import datetime

router = APIRouter()


def serialize_order(doc):
    return {
        "id": str(doc["_id"]),
        "user_id": doc["user_id"],
        "user_name": doc["user_name"],
        "items": doc["items"],
        "total": doc["total"],
        "status": doc["status"],
        "created_at": doc["created_at"],
    }


@router.get("", response_model=list[OrderOut])
async def get_orders(user_id: Optional[str] = None):
    query = {}
    if user_id:
        query["user_id"] = user_id
    orders = []
    async for doc in orders_collection.find(query).sort("created_at", -1):
        orders.append(serialize_order(doc))
    return orders


@router.get("/{order_id}", response_model=OrderOut)
async def get_order(order_id: str):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(status_code=400, detail="Invalid order ID")
    doc = await orders_collection.find_one({"_id": ObjectId(order_id)})
    if not doc:
        raise HTTPException(status_code=404, detail="Order not found")
    return serialize_order(doc)


@router.post("", response_model=OrderOut)
async def create_order(order: OrderCreate):
    doc = order.model_dump()
    doc["status"] = "pending"
    doc["created_at"] = datetime.utcnow()
    result = await orders_collection.insert_one(doc)
    created = await orders_collection.find_one({"_id": result.inserted_id})
    return serialize_order(created)


@router.patch("/{order_id}/status", response_model=OrderOut)
async def update_order_status(order_id: str, data: OrderStatusUpdate):
    if not ObjectId.is_valid(order_id):
        raise HTTPException(status_code=400, detail="Invalid order ID")
    await orders_collection.update_one(
        {"_id": ObjectId(order_id)}, {"$set": {"status": data.status}}
    )
    updated = await orders_collection.find_one({"_id": ObjectId(order_id)})
    if not updated:
        raise HTTPException(status_code=404, detail="Order not found")
    return serialize_order(updated)
