"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DishCard from "@/components/DishCard";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { getDishes, getCategories, getReviews, createReview } from "@/lib/api";
import { Dish, Category, Review } from "@/lib/types";
import { Search, Star, Send } from "lucide-react";

function StarRating({ rating, onRate }: { rating: number; onRate?: (n: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onRate?.(n)}
          onMouseEnter={() => onRate && setHovered(n)}
          onMouseLeave={() => onRate && setHovered(0)}
          className={onRate ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            className={`h-4 w-4 transition-colors ${
              n <= (hovered || rating) ? "fill-accent text-accent" : "text-border"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function MenuPage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Review form state
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const { isLoggedIn, isAdmin, user } = useAuth();
  const { addItem } = useCart();

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
    getReviews().then(setReviews).catch(() => setReviews([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    getDishes(activeCategory)
      .then(setDishes)
      .catch(() => setDishes([]))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const filteredDishes = dishes.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (dish: Dish) => {
    addItem({ dish_id: dish.id, name: dish.name, quantity: 1, price: dish.price, image: dish.image });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedDish) return;
    setSubmittingReview(true);
    try {
      const newReview = await createReview({
        dish_id: selectedDish.id,
        dish_name: selectedDish.name,
        user_id: user.id,
        user_name: user.name,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviews((prev) => [newReview, ...prev]);
      setReviewComment("");
      setReviewRating(5);
      setSelectedDish(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to submit review";
      alert(msg);
    }
    setSubmittingReview(false);
  };

  const categoryTabs = [{ id: "all", name: "All", icon: null }, ...categories];

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Our Menu</h1>
          <p className="mt-1 text-sm text-muted">Explore our handcrafted selection</p>
        </div>

        {/* Search + Filters */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categoryTabs.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat.name
                    ? "bg-primary text-white"
                    : "border border-border bg-white hover:bg-card"
                }`}
              >
                {"icon" in cat && cat.icon && <span className="mr-1.5">{cat.icon}</span>}
                {cat.name}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-border bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary w-full sm:w-64"
            />
          </div>
        </div>

        {/* Dishes Grid */}
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 animate-pulse rounded-xl bg-card" />
            ))}
          </div>
        ) : filteredDishes.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-muted">No dishes found</p>
            <p className="mt-1 text-sm text-muted-light">Try a different category or search term</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onAddToCart={isLoggedIn && !isAdmin ? handleAddToCart : undefined}
              />
            ))}
          </div>
        )}

        {/* Reviews Section */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Customer Reviews</h2>
              <p className="mt-1 text-sm text-muted">What our guests are saying</p>
            </div>
            {isLoggedIn && !isAdmin && (
              <button
                onClick={() => setSelectedDish(dishes[0] || null)}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-card transition-colors"
              >
                <Star className="h-4 w-4" />
                Write a Review
              </button>
            )}
          </div>

          {/* Review Form */}
          {selectedDish && isLoggedIn && !isAdmin && (
            <form
              onSubmit={handleSubmitReview}
              className="mb-8 rounded-xl border border-border bg-white p-6"
            >
              <h3 className="mb-4 text-base font-semibold">Write a Review</h3>
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Dish</label>
                  <select
                    value={selectedDish.id}
                    onChange={(e) => setSelectedDish(dishes.find((d) => d.id === e.target.value) || null)}
                    className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-primary"
                  >
                    {dishes.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Rating</label>
                  <div className="flex items-center gap-2 pt-1">
                    <StarRating rating={reviewRating} onRate={setReviewRating} />
                    <span className="text-sm text-muted">{reviewRating}/5</span>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium">Comment</label>
                <textarea
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={3}
                  placeholder="Share your experience..."
                  className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-primary resize-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-card transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-light transition-colors disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          )}

          {reviews.length === 0 ? (
            <div className="rounded-xl border border-border bg-white py-12 text-center">
              <Star className="mx-auto mb-3 h-8 w-8 text-muted opacity-40" />
              <p className="text-sm text-muted">No reviews yet. Be the first to leave one!</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-xl border border-border bg-white p-5">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold">{review.user_name}</p>
                      <p className="text-xs text-muted">{review.dish_name}</p>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-sm leading-relaxed text-muted">&ldquo;{review.comment}&rdquo;</p>
                  <p className="mt-3 text-[11px] text-muted-light">
                    {new Date(review.created_at).toLocaleDateString("en-US", {
                      month: "short", day: "numeric", year: "numeric",
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
