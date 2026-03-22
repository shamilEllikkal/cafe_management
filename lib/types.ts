export interface User {
  id: string;
  name: string;
  role: "admin" | "user";
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string | null;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
  available: boolean;
}

export interface OrderItem {
  dish_id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  user_id: string;
  user_name: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "preparing" | "ready" | "delivered";
  created_at: string;
}

export interface CartItem extends OrderItem {
  image: string | null;
}

export interface Review {
  id: string;
  dish_id: string;
  dish_name: string;
  user_id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface LoginPayload {
  name: string;
  password: string;
  role: "admin" | "user";
}

export interface DishCreatePayload {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
  available: boolean;
}

export interface ReviewCreatePayload {
  dish_id: string;
  dish_name: string;
  user_id: string;
  user_name: string;
  rating: number;
  comment: string;
}
