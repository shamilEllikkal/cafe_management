"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UtensilsCrossed, ClipboardList, Tag, Star, LogOut, Coffee } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/admin",            label: "Dashboard",  icon: LayoutDashboard },
  { href: "/admin/dishes",     label: "Dishes",     icon: UtensilsCrossed },
  { href: "/admin/categories", label: "Categories", icon: Tag             },
  { href: "/admin/orders",     label: "Orders",     icon: ClipboardList   },
  { href: "/admin/reviews",    label: "Reviews",    icon: Star            },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-border px-6">
        <Coffee className="h-5 w-5 text-accent" />
        <span className="text-lg font-bold">Admin Panel</span>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "text-muted hover:bg-card hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4">
        <div className="mb-3 px-4">
          <p className="text-xs text-muted">Logged in as</p>
          <p className="text-sm font-semibold">{user?.name}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-muted hover:bg-card hover:text-danger transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
