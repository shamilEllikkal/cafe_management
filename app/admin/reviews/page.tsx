"use client";

import { useState, useEffect } from "react";
import { getReviews, deleteReview } from "@/lib/api";
import { Review } from "@/lib/types";
import { Star, Trash2 } from "lucide-react";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${n <= rating ? "fill-accent text-accent" : "text-border"}`}
        />
      ))}
    </div>
  );
}

export default function AdminReviewsPage() {
  const [reviews, setReviews]   = useState<Review[]>([]);
  const [loading, setLoading]   = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchReviews = () => {
    setLoading(true);
    getReviews()
      .then(setReviews)
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchReviews(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this review?")) return;
    setDeleting(id);
    try {
      await deleteReview(id);
      fetchReviews();
    } catch {
      alert("Failed to delete review");
    }
    setDeleting(null);
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "—";

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reviews</h1>
          <p className="text-sm text-muted">
            {reviews.length} reviews · avg rating {avgRating}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl bg-white" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-xl border border-border bg-white py-16 text-center">
          <Star className="mx-auto mb-3 h-10 w-10 text-muted opacity-30" />
          <p className="text-muted">No reviews yet</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                {["Customer", "Dish", "Rating", "Comment", "Date", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-card/50 transition-colors">
                  <td className="px-5 py-4 text-sm font-medium">{review.user_name}</td>
                  <td className="px-5 py-4 text-sm text-muted">{review.dish_name}</td>
                  <td className="px-5 py-4">
                    <Stars rating={review.rating} />
                  </td>
                  <td className="px-5 py-4 text-sm text-muted max-w-xs">
                    <p className="truncate">{review.comment}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-muted whitespace-nowrap">
                    {new Date(review.created_at).toLocaleDateString("en-US", {
                      month: "short", day: "numeric", year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => handleDelete(review.id)}
                      disabled={deleting === review.id}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-red-50 hover:text-danger transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
