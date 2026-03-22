"use client";

import { useState, useEffect } from "react";
import { getDishes, getOrders } from "@/lib/api";
import { Dish, Order } from "@/lib/types";
import { UtensilsCrossed, ClipboardList, Clock, DollarSign } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDishes(), getOrders()])
      .then(([d, o]) => {
        setDishes(d);
        setOrders(o);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-white" />
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: "Total Dishes",
      value: dishes.length,
      icon: UtensilsCrossed,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Total Orders",
      value: orders.length,
      icon: ClipboardList,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      label: "Total Revenue",
      value: `$${revenue.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted">Welcome to your admin panel</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/dishes"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-light transition-colors"
          >
            Manage Dishes
          </Link>
          <Link
            href="/admin/orders"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-white transition-colors"
          >
            View Orders
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-border bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl border border-border bg-white">
        <div className="border-b border-border px-6 py-4">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
        </div>
        <div className="divide-y divide-border">
          {orders.slice(0, 5).map((order) => (
            <div key={order.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="text-sm font-medium">{order.user_name}</p>
                <p className="text-xs text-muted">
                  {order.items.length} items &middot;{" "}
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    order.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : order.status === "preparing"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "ready"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {order.status}
                </span>
                <span className="text-sm font-bold">${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="px-6 py-8 text-center text-sm text-muted">No orders yet</div>
          )}
        </div>
      </div>
    </div>
  );
}
