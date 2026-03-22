"use client";

import { useState, useEffect } from "react";
import { getDishes, createDish, updateDish, deleteDish } from "@/lib/api";
import { Dish, DishCreatePayload } from "@/lib/types";
import DishForm from "@/components/DishForm";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import Image from "next/image";
import { resolveImageUrl } from "@/lib/constants";

export default function AdminDishesPage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editDish, setEditDish] = useState<Dish | undefined>(undefined);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchDishes = () => {
    setLoading(true);
    getDishes()
      .then(setDishes)
      .catch(() => setDishes([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDishes();
  }, []);

  const handleCreate = async (data: DishCreatePayload) => {
    try {
      await createDish(data);
      setShowForm(false);
      fetchDishes();
    } catch {
      alert("Failed to create dish");
    }
  };

  const handleUpdate = async (data: DishCreatePayload) => {
    if (!editDish) return;
    try {
      await updateDish(editDish.id, data);
      setEditDish(undefined);
      setShowForm(false);
      fetchDishes();
    } catch {
      alert("Failed to update dish");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this dish?")) return;
    setDeleting(id);
    try {
      await deleteDish(id);
      fetchDishes();
    } catch {
      alert("Failed to delete dish");
    }
    setDeleting(null);
  };

  const openEdit = (dish: Dish) => {
    setEditDish(dish);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditDish(undefined);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dishes</h1>
          <p className="text-sm text-muted">Manage your menu items</p>
        </div>
        <button
          onClick={() => {
            setEditDish(undefined);
            setShowForm(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-light transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Dish
        </button>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                {editDish ? "Edit Dish" : "Add New Dish"}
              </h2>
              <button onClick={closeForm} className="text-muted hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <DishForm
              dish={editDish}
              onSubmit={editDish ? handleUpdate : handleCreate}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      {/* Dishes Table */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-lg bg-white" />
          ))}
        </div>
      ) : dishes.length === 0 ? (
        <div className="rounded-xl border border-border bg-white py-16 text-center">
          <p className="text-muted">No dishes yet. Add your first dish!</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                  Dish
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {dishes.map((dish) => {
                const imageSrc = resolveImageUrl(dish.image);

                return (
                <tr key={dish.id} className="hover:bg-card/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 overflow-hidden rounded-lg bg-card">
                        {imageSrc ? (
                          <Image
                            src={imageSrc}
                            alt={dish.name}
                            width={40}
                            height={40}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-muted">
                            N/A
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{dish.name}</p>
                        <p className="text-xs text-muted truncate max-w-[200px]">
                          {dish.description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-medium">
                      {dish.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold">
                    ${dish.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        dish.available
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {dish.available ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(dish)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-card hover:text-foreground transition-colors"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(dish.id)}
                        disabled={deleting === dish.id}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-red-50 hover:text-danger transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
