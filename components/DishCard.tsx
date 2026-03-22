"use client";

import Image from "next/image";
import { Plus, ShoppingCart } from "lucide-react";
import { Dish } from "@/lib/types";
import { resolveImageUrl } from "@/lib/constants";

interface DishCardProps {
  dish: Dish;
  onAddToCart?: (dish: Dish) => void;
}

export default function DishCard({ dish, onAddToCart }: DishCardProps) {
  const imageSrc = resolveImageUrl(dish.image);

  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-white transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-card">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={dish.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center text-muted">
              <ShoppingCart className="mx-auto h-10 w-10 mb-2 opacity-30" />
              <span className="text-xs">No image</span>
            </div>
          </div>
        )}
        {!dish.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-white px-4 py-1 text-sm font-semibold text-primary">
              Unavailable
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-primary backdrop-blur-sm">
          {dish.category}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-base font-semibold leading-tight">{dish.name}</h3>
          <span className="ml-2 whitespace-nowrap text-base font-bold text-accent">
            ${dish.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-muted line-clamp-2">
          {dish.description}
        </p>
        {onAddToCart && dish.available && (
          <button
            onClick={() => onAddToCart(dish)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-light"
          >
            <Plus className="h-4 w-4" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
