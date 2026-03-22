"use client";

import { useEffect, useState } from "react";
import { Dish } from "@/lib/types";
import { getDishes } from "@/lib/api";
import DishCard from "./DishCard";

export default function FeaturedDishes() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDishes()
      .then((data) => setDishes(data.slice(0, 4)))
      .catch(() => setDishes([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">Our Favorites</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-xl bg-border" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (dishes.length === 0) return null;

  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold">Our Favorites</h2>
          <p className="text-muted">Hand-picked selections loved by our customers</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
