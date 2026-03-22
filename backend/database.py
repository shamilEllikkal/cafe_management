from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URL = "mongodb://localhost:27017"
DATABASE_NAME = "cafe_management"

client = AsyncIOMotorClient(MONGO_URL)
db = client[DATABASE_NAME]

users_collection = db["users"]
dishes_collection = db["dishes"]
orders_collection = db["orders"]
categories_collection = db["categories"]
reviews_collection = db["reviews"]
