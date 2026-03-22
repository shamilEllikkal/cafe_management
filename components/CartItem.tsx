"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/lib/types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (dishId: string, quantity: number) => void;
  onRemove: (dishId: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-white p-4">
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold truncate">{item.name}</h4>
        <p className="text-sm text-muted">${item.price.toFixed(2)} each</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQuantity(item.dish_id, item.quantity - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-card transition-colors"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.dish_id, item.quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-card transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold w-16 text-right">
          ${(item.price * item.quantity).toFixed(2)}
        </span>
        <button
          onClick={() => onRemove(item.dish_id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-red-50 hover:text-danger transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
