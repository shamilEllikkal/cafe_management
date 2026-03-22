from pydantic import BaseModel
from typing import Optional, List, Literal
from datetime import datetime


# ── Users ────────────────────────────────────────────────────────────────────

class UserLogin(BaseModel):
    name: str
    password: str
    role: Literal["admin", "user"]


class UserOut(BaseModel):
    id: str
    name: str
    role: str


# ── Categories ───────────────────────────────────────────────────────────────

class CategoryCreate(BaseModel):
    name: str
    description: str
    icon: Optional[str] = None


class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None


class CategoryOut(BaseModel):
    id: str
    name: str
    description: str
    icon: Optional[str] = None


# ── Dishes ───────────────────────────────────────────────────────────────────

class DishCreate(BaseModel):
    name: str
    description: str
    price: float
    category: str
    image: Optional[str] = None
    available: bool = True


class DishUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    category: Optional[str] = None
    image: Optional[str] = None
    available: Optional[bool] = None


class DishOut(BaseModel):
    id: str
    name: str
    description: str
    price: float
    category: str
    image: Optional[str] = None
    available: bool


# ── Orders ───────────────────────────────────────────────────────────────────

class OrderItem(BaseModel):
    dish_id: str
    name: str
    quantity: int
    price: float


class OrderCreate(BaseModel):
    user_id: str
    user_name: str
    items: List[OrderItem]
    total: float


class OrderStatusUpdate(BaseModel):
    status: Literal["pending", "preparing", "ready", "delivered"]


class OrderOut(BaseModel):
    id: str
    user_id: str
    user_name: str
    items: List[OrderItem]
    total: float
    status: str
    created_at: datetime


# ── Reviews ──────────────────────────────────────────────────────────────────

class ReviewCreate(BaseModel):
    dish_id: str
    dish_name: str
    user_id: str
    user_name: str
    rating: int
    comment: str


class ReviewOut(BaseModel):
    id: str
    dish_id: str
    dish_name: str
    user_id: str
    user_name: str
    rating: int
    comment: str
    created_at: datetime
