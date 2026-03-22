"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartItemComponent from "@/components/CartItem";
import OrderCard from "@/components/OrderCard";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { createOrder, getOrders } from "@/lib/api";
import { Order } from "@/lib/types";
import { ShoppingBag, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function OrderPage() {
  const { user, isLoggedIn, loading: authLoading } = useAuth();
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalItems } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [placing, setPlacing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [authLoading, isLoggedIn, router]);

  useEffect(() => {
    if (user) {
      getOrders(user.id)
        .then(setOrders)
        .catch(() => setOrders([]))
        .finally(() => setLoadingOrders(false));
    }
  }, [user, success]);

  const handlePlaceOrder = async () => {
    if (!user || items.length === 0) return;
    setPlacing(true);
    try {
      await createOrder({
        user_id: user.id,
        user_name: user.name,
        items: items.map((i) => ({
          dish_id: i.dish_id,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        })),
        total: totalPrice,
      });
      clearCart();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      alert("Failed to place order");
    }
    setPlacing(false);
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-8 text-3xl font-bold">Your Order</h1>

        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-green-50 border border-green-200 px-5 py-4">
            <CheckCircle className="h-5 w-5 text-success" />
            <p className="text-sm font-medium text-green-800">Order placed successfully!</p>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold">
              Cart {totalItems > 0 && `(${totalItems} items)`}
            </h2>
            {items.length === 0 ? (
              <div className="rounded-xl border border-border bg-white py-16 text-center">
                <ShoppingBag className="mx-auto mb-3 h-12 w-12 text-muted opacity-40" />
                <p className="text-sm font-medium text-muted">Your cart is empty</p>
                <Link
                  href="/menu"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  Browse menu <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <CartItemComponent
                    key={item.dish_id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="sticky top-24 rounded-xl border border-border bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
              <div className="space-y-3 border-b border-border pb-4">
                {items.map((item) => (
                  <div key={item.dish_id} className="flex justify-between text-sm">
                    <span className="text-muted">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-between">
                <span className="text-base font-semibold">Total</span>
                <span className="text-xl font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <button
                onClick={handlePlaceOrder}
                disabled={items.length === 0 || placing}
                className="mt-6 w-full rounded-lg bg-accent py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-50"
              >
                {placing ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="mt-14">
          <h2 className="mb-6 text-xl font-bold">Order History</h2>
          {loadingOrders ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-48 animate-pulse rounded-xl bg-card" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <p className="text-sm text-muted">No orders yet</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
