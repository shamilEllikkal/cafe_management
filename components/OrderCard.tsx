"use client";

import { Order } from "@/lib/types";
import { Clock, ChefHat, CheckCircle, Truck } from "lucide-react";

interface OrderCardProps {
  order: Order;
  showStatusControl?: boolean;
  onStatusChange?: (orderId: string, status: string) => void;
}

const STATUS_CONFIG = {
  pending: { label: "Pending", icon: Clock, color: "bg-yellow-100 text-yellow-800" },
  preparing: { label: "Preparing", icon: ChefHat, color: "bg-blue-100 text-blue-800" },
  ready: { label: "Ready", icon: CheckCircle, color: "bg-green-100 text-green-800" },
  delivered: { label: "Delivered", icon: Truck, color: "bg-gray-100 text-gray-800" },
};

const STATUSES = ["pending", "preparing", "ready", "delivered"] as const;

export default function OrderCard({ order, showStatusControl, onStatusChange }: OrderCardProps) {
  const config = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
  const StatusIcon = config.icon;

  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted">Order #{order.id.slice(-6).toUpperCase()}</p>
          <p className="text-sm font-semibold">{order.user_name}</p>
        </div>
        <div className="flex items-center gap-2">
          {showStatusControl && onStatusChange ? (
            <select
              value={order.status}
              onChange={(e) => onStatusChange(order.id, e.target.value)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium outline-none focus:border-primary"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_CONFIG[s].label}
                </option>
              ))}
            </select>
          ) : (
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${config.color}`}>
              <StatusIcon className="h-3.5 w-3.5" />
              {config.label}
            </span>
          )}
        </div>
      </div>
      <div className="space-y-2">
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="text-muted">
              {item.quantity}x {item.name}
            </span>
            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="text-xs text-muted">
          {new Date(order.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
        <span className="text-base font-bold">${order.total.toFixed(2)}</span>
      </div>
    </div>
  );
}
