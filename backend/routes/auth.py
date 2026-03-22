from fastapi import APIRouter, HTTPException
from database import users_collection
from models import UserLogin, UserOut

router = APIRouter()


def serialize_user(doc):
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "role": doc["role"],
    }


@router.post("/login", response_model=UserOut)
async def login(data: UserLogin):
    if data.role == "admin":
        if data.password != "admin123":
            raise HTTPException(status_code=401, detail="Invalid admin password")
        user = await users_collection.find_one({"name": data.name, "role": "admin"})
        if not user:
            result = await users_collection.insert_one(
                {"name": data.name, "password": data.password, "role": "admin"}
            )
            user = await users_collection.find_one({"_id": result.inserted_id})
    else:
        user = await users_collection.find_one({"name": data.name, "role": "user"})
        if not user:
            result = await users_collection.insert_one(
                {"name": data.name, "password": data.password, "role": "user"}
            )
            user = await users_collection.find_one({"_id": result.inserted_id})

    return serialize_user(user)
