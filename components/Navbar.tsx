"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, LogOut, Coffee, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { user, logout, isLoggedIn, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Coffee className="h-6 w-6 text-accent" />
          <span className="text-xl font-bold tracking-tight">Cafe Delight</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/menu" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
            Menu
          </Link>
          {isLoggedIn && !isAdmin && (
            <Link href="/order" className="relative text-sm font-medium text-muted hover:text-foreground transition-colors">
              <div className="flex items-center gap-1">
                <ShoppingCart className="h-4 w-4" />
                Cart
                {totalItems > 0 && (
                  <span className="absolute -right-4 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>
          )}
          {isAdmin && (
            <Link href="/admin" className="text-sm font-medium text-muted hover:text-foreground transition-colors">
              Dashboard
            </Link>
          )}
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-muted">
                Hi, {user?.name}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted hover:bg-card transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary-light transition-colors"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium">
              Home
            </Link>
            <Link href="/menu" onClick={() => setMobileOpen(false)} className="text-sm font-medium">
              Menu
            </Link>
            {isLoggedIn && !isAdmin && (
              <Link href="/order" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-sm font-medium">
                <ShoppingCart className="h-4 w-4" />
                Cart {totalItems > 0 && `(${totalItems})`}
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="text-sm font-medium">
                Dashboard
              </Link>
            )}
            {isLoggedIn ? (
              <button onClick={() => { logout(); setMobileOpen(false); }} className="text-left text-sm font-medium text-danger">
                Logout
              </button>
            ) : (
              <Link href="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-accent">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
