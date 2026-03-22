"use client";

import { useState, useEffect } from "react";
import { getCategories, createCategory, updateCategory, deleteCategory } from "@/lib/api";
import { Category } from "@/lib/types";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading]       = useState(true);
  const [showForm, setShowForm]     = useState(false);
  const [editItem, setEditItem]     = useState<Category | null>(null);
  const [name, setName]             = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon]             = useState("");
  const [saving, setSaving]         = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(); }, []);

  const openCreate = () => {
    setEditItem(null);
    setName(""); setDescription(""); setIcon("");
    setShowForm(true);
  };

  const openEdit = (cat: Category) => {
    setEditItem(cat);
    setName(cat.name); setDescription(cat.description); setIcon(cat.icon || "");
    setShowForm(true);
  };

  const closeForm = () => { setShowForm(false); setEditItem(null); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await updateCategory(editItem.id, { name, description, icon: icon || undefined });
      } else {
        await createCategory({ name, description, icon: icon || undefined });
      }
      closeForm();
      fetchCategories();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to save category");
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
      fetchCategories();
    } catch {
      alert("Failed to delete category");
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Categories</h1>
          <p className="text-sm text-muted">Manage dish categories</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-light transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">{editItem ? "Edit Category" : "Add Category"}</h2>
              <button onClick={closeForm} className="text-muted hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Name</label>
                <input
                  required value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Beverages"
                  className="w-full rounded-lg border border-border px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Description</label>
                <textarea
                  required value={description} onChange={(e) => setDescription(e.target.value)}
                  rows={2} placeholder="Short description of this category"
                  className="w-full rounded-lg border border-border px-4 py-2.5 text-sm outline-none focus:border-primary resize-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Icon (emoji)</label>
                <input
                  value={icon} onChange={(e) => setIcon(e.target.value)}
                  placeholder="e.g. ☕"
                  className="w-full rounded-lg border border-border px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={closeForm}
                  className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-card transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-light transition-colors disabled:opacity-50">
                  <Check className="h-4 w-4" />
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-xl bg-white" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-xl border border-border bg-white py-16 text-center">
          <p className="text-muted">No categories yet. Add your first one!</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id} className="group relative rounded-xl border border-border bg-white p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {cat.icon && <span className="text-2xl">{cat.icon}</span>}
                  <div>
                    <h3 className="font-semibold">{cat.name}</h3>
                    <p className="mt-0.5 text-xs text-muted line-clamp-2">{cat.description}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(cat)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-muted hover:bg-card hover:text-foreground transition-colors">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => handleDelete(cat.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-muted hover:bg-red-50 hover:text-danger transition-colors">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
