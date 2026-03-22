import { API_BASE } from "./constants";
import type {
  User, Category, Dish, Order, Review,
  LoginPayload, DishCreatePayload, ReviewCreatePayload,
} from "./types";

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || `API Error: ${res.status}`);
  }
  return res.json();
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export const loginUser = (data: LoginPayload) =>
  fetchAPI<User>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ── Categories ────────────────────────────────────────────────────────────────

export const getCategories = () =>
  fetchAPI<Category[]>("/api/categories");

export const createCategory = (data: { name: string; description: string; icon?: string }) =>
  fetchAPI<Category>("/api/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateCategory = (id: string, data: Partial<{ name: string; description: string; icon: string }>) =>
  fetchAPI<Category>(`/api/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteCategory = (id: string) =>
  fetchAPI<{ message: string }>(`/api/categories/${id}`, { method: "DELETE" });

// ── Dishes ────────────────────────────────────────────────────────────────────

export const getDishes = (category?: string) =>
  fetchAPI<Dish[]>(`/api/dishes${category && category !== "All" ? `?category=${category}` : ""}`);

export const getDish = (id: string) => fetchAPI<Dish>(`/api/dishes/${id}`);

export const createDish = (data: DishCreatePayload) =>
  fetchAPI<Dish>("/api/dishes", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateDish = (id: string, data: Partial<DishCreatePayload>) =>
  fetchAPI<Dish>(`/api/dishes/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteDish = (id: string) =>
  fetchAPI<{ message: string }>(`/api/dishes/${id}`, { method: "DELETE" });

// ── Upload ────────────────────────────────────────────────────────────────────

export const uploadImage = async (file: File): Promise<{ filename: string; url: string }> => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE}/api/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Upload failed");
  return res.json();
};

// ── Orders ────────────────────────────────────────────────────────────────────

export const getOrders = (userId?: string) =>
  fetchAPI<Order[]>(`/api/orders${userId ? `?user_id=${userId}` : ""}`);

export const createOrder = (data: {
  user_id: string;
  user_name: string;
  items: { dish_id: string; name: string; quantity: number; price: number }[];
  total: number;
}) =>
  fetchAPI<Order>("/api/orders", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateOrderStatus = (id: string, status: string) =>
  fetchAPI<Order>(`/api/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

// ── Reviews ───────────────────────────────────────────────────────────────────

export const getReviews = (dishId?: string) =>
  fetchAPI<Review[]>(`/api/reviews${dishId ? `?dish_id=${dishId}` : ""}`);

export const createReview = (data: ReviewCreatePayload) =>
  fetchAPI<Review>("/api/reviews", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const deleteReview = (id: string) =>
  fetchAPI<{ message: string }>(`/api/reviews/${id}`, { method: "DELETE" });
