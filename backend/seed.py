import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timedelta

MONGO_URL = "mongodb://localhost:27017"
DATABASE_NAME = "cafe_management"


async def seed():
    client = AsyncIOMotorClient(MONGO_URL)
    db = client[DATABASE_NAME]

    # Clear all 5 collections
    await db.users.delete_many({})
    await db.categories.delete_many({})
    await db.dishes.delete_many({})
    await db.orders.delete_many({})
    await db.reviews.delete_many({})

    # ── 1. Users ─────────────────────────────────────────────────────────────
    users = [
        {"name": "admin", "password": "admin123", "role": "admin"},
        {"name": "john",  "password": "user123",  "role": "user"},
        {"name": "sara",  "password": "user123",  "role": "user"},
    ]
    user_result = await db.users.insert_many(users)
    user_ids = user_result.inserted_ids
    print(f"[OK] Seeded {len(users)} users")

    # ── 2. Categories ─────────────────────────────────────────────────────────
    categories = [
        {"name": "Appetizers",   "description": "Light starters and small bites to kick off your meal",      "icon": "🥗"},
        {"name": "Main Course",  "description": "Hearty and satisfying main dishes crafted with care",       "icon": "🍽️"},
        {"name": "Desserts",     "description": "Sweet treats and indulgent finishes to complete your meal", "icon": "🍰"},
        {"name": "Beverages",    "description": "Hot and cold drinks, coffees, teas, and fresh juices",      "icon": "☕"},
        {"name": "Specials",     "description": "Chef's seasonal picks and limited-time signature dishes",   "icon": "⭐"},
    ]
    await db.categories.insert_many(categories)
    print(f"[OK] Seeded {len(categories)} categories")

    # ── 3. Dishes ─────────────────────────────────────────────────────────────
    dishes = [
        # Beverages
        {"name": "Classic Espresso",    "description": "Rich single shot from premium Arabica beans",                             "price": 3.50,  "category": "Beverages",   "image": None, "available": True},
        {"name": "Cappuccino",          "description": "Espresso with steamed milk and a thick layer of velvety foam",            "price": 4.50,  "category": "Beverages",   "image": None, "available": True},
        {"name": "Iced Matcha Latte",   "description": "Ceremonial grade matcha whisked with cold oat milk over ice",             "price": 5.00,  "category": "Beverages",   "image": None, "available": True},
        {"name": "Fresh Orange Juice",  "description": "Freshly squeezed oranges, served chilled with no added sugar",            "price": 4.00,  "category": "Beverages",   "image": None, "available": True},
        # Appetizers
        {"name": "Bruschetta",          "description": "Toasted sourdough topped with fresh tomatoes, basil, and balsamic glaze", "price": 7.50,  "category": "Appetizers",  "image": None, "available": True},
        {"name": "Garlic Bread",        "description": "Crispy baguette slices with roasted garlic butter and herbs",             "price": 5.50,  "category": "Appetizers",  "image": None, "available": True},
        {"name": "Soup of the Day",     "description": "Chef's daily soup served with crusty artisan bread",                      "price": 6.50,  "category": "Appetizers",  "image": None, "available": True},
        # Main Course
        {"name": "Grilled Chicken Panini", "description": "Herb-marinated chicken with mozzarella and roasted peppers on ciabatta", "price": 12.00, "category": "Main Course", "image": None, "available": True},
        {"name": "Margherita Pizza",    "description": "Wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil",  "price": 14.00, "category": "Main Course", "image": None, "available": True},
        {"name": "Caesar Salad",        "description": "Crisp romaine with Caesar dressing, parmesan shavings, and croutons",     "price": 9.50,  "category": "Main Course", "image": None, "available": True},
        # Desserts
        {"name": "Tiramisu",            "description": "Classic Italian layers of espresso-soaked ladyfingers and mascarpone",     "price": 8.00,  "category": "Desserts",    "image": None, "available": True},
        {"name": "Chocolate Lava Cake", "description": "Warm chocolate cake with a molten center, served with vanilla ice cream",  "price": 9.00,  "category": "Desserts",    "image": None, "available": True},
        # Specials
        {"name": "Chef's Pasta",        "description": "Seasonal hand-made pasta with truffle oil and wild mushrooms",             "price": 16.00, "category": "Specials",    "image": None, "available": True},
        {"name": "Smashed Avocado Toast","description": "Sourdough toast with smashed avocado, feta, chilli flakes, and an egg",  "price": 10.50, "category": "Specials",    "image": None, "available": True},
    ]
    await db.dishes.insert_many(dishes)
    dish_docs = []
    async for d in db.dishes.find():
        dish_docs.append(d)
    print(f"[OK] Seeded {len(dishes)} dishes")

    # ── 4. Orders ─────────────────────────────────────────────────────────────
    orders = [
        {
            "user_id": str(user_ids[1]),
            "user_name": "john",
            "items": [
                {"dish_id": str(dish_docs[0]["_id"]), "name": dish_docs[0]["name"], "quantity": 2, "price": dish_docs[0]["price"]},
                {"dish_id": str(dish_docs[7]["_id"]), "name": dish_docs[7]["name"], "quantity": 1, "price": dish_docs[7]["price"]},
            ],
            "total": dish_docs[0]["price"] * 2 + dish_docs[7]["price"],
            "status": "delivered",
            "created_at": datetime.utcnow() - timedelta(days=3),
        },
        {
            "user_id": str(user_ids[2]),
            "user_name": "sara",
            "items": [
                {"dish_id": str(dish_docs[10]["_id"]), "name": dish_docs[10]["name"], "quantity": 1, "price": dish_docs[10]["price"]},
                {"dish_id": str(dish_docs[1]["_id"]),  "name": dish_docs[1]["name"],  "quantity": 2, "price": dish_docs[1]["price"]},
            ],
            "total": dish_docs[10]["price"] + dish_docs[1]["price"] * 2,
            "status": "preparing",
            "created_at": datetime.utcnow() - timedelta(hours=2),
        },
        {
            "user_id": str(user_ids[1]),
            "user_name": "john",
            "items": [
                {"dish_id": str(dish_docs[12]["_id"]), "name": dish_docs[12]["name"], "quantity": 1, "price": dish_docs[12]["price"]},
                {"dish_id": str(dish_docs[3]["_id"]),  "name": dish_docs[3]["name"],  "quantity": 1, "price": dish_docs[3]["price"]},
            ],
            "total": dish_docs[12]["price"] + dish_docs[3]["price"],
            "status": "pending",
            "created_at": datetime.utcnow(),
        },
    ]
    await db.orders.insert_many(orders)
    print(f"[OK] Seeded {len(orders)} orders")

    # ── 5. Reviews ────────────────────────────────────────────────────────────
    reviews = [
        {"dish_id": str(dish_docs[0]["_id"]), "dish_name": dish_docs[0]["name"],  "user_id": str(user_ids[1]), "user_name": "john", "rating": 5, "comment": "Best espresso in town! Rich and perfectly balanced.",           "created_at": datetime.utcnow() - timedelta(days=2)},
        {"dish_id": str(dish_docs[1]["_id"]), "dish_name": dish_docs[1]["name"],  "user_id": str(user_ids[2]), "user_name": "sara", "rating": 5, "comment": "Creamy and delicious, the foam was perfect.",                   "created_at": datetime.utcnow() - timedelta(days=1)},
        {"dish_id": str(dish_docs[7]["_id"]), "dish_name": dish_docs[7]["name"],  "user_id": str(user_ids[1]), "user_name": "john", "rating": 4, "comment": "Really good panini, the pesto added amazing flavour!",          "created_at": datetime.utcnow() - timedelta(hours=5)},
        {"dish_id": str(dish_docs[8]["_id"]), "dish_name": dish_docs[8]["name"],  "user_id": str(user_ids[2]), "user_name": "sara", "rating": 5, "comment": "Wood-fired perfection. The crust was crispy and delicious.",     "created_at": datetime.utcnow() - timedelta(hours=3)},
        {"dish_id": str(dish_docs[10]["_id"]),"dish_name": dish_docs[10]["name"], "user_id": str(user_ids[2]), "user_name": "sara", "rating": 5, "comment": "Authentic tiramisu, tastes just like Italy!",                   "created_at": datetime.utcnow() - timedelta(hours=1)},
        {"dish_id": str(dish_docs[11]["_id"]),"dish_name": dish_docs[11]["name"], "user_id": str(user_ids[1]), "user_name": "john", "rating": 4, "comment": "The molten center was incredible. Great dessert.",               "created_at": datetime.utcnow() - timedelta(minutes=30)},
        {"dish_id": str(dish_docs[12]["_id"]),"dish_name": dish_docs[12]["name"], "user_id": str(user_ids[2]), "user_name": "sara", "rating": 5, "comment": "The truffle pasta is absolutely divine. Must try!",              "created_at": datetime.utcnow() - timedelta(minutes=10)},
    ]
    await db.reviews.insert_many(reviews)
    print(f"[OK] Seeded {len(reviews)} reviews")

    print("\n[DONE] All 5 collections seeded successfully!")
    client.close()


if __name__ == "__main__":
    asyncio.run(seed())
