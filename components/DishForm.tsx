"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";
import { Dish, DishCreatePayload } from "@/lib/types";
import { resolveImageUrl } from "@/lib/constants";
import { uploadImage, getCategories } from "@/lib/api";

interface DishFormProps {
  dish?: Dish;
  onSubmit: (data: DishCreatePayload) => void;
  onCancel: () => void;
}

export default function DishForm({ dish, onSubmit, onCancel }: DishFormProps) {
  const [name, setName] = useState(dish?.name || "");
  const [description, setDescription] = useState(dish?.description || "");
  const [price, setPrice] = useState(dish?.price?.toString() || "");
  const [category, setCategory] = useState(dish?.category || "");
  const [imageUrl, setImageUrl] = useState(dish?.image || "");
  const [available, setAvailable] = useState(dish?.available ?? true);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(resolveImageUrl(dish?.image));
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getCategories()
      .then((cats) => {
        const names = cats.map((c) => c.name);
        setCategories(names);
        if (!dish?.category && names.length > 0) setCategory(names[0]);
      })
      .catch(() => {
        const fallback = ["Appetizers", "Main Course", "Desserts", "Beverages", "Specials"];
        setCategories(fallback);
        if (!dish?.category) setCategory(fallback[0]);
      });
  }, [dish?.category]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const result = await uploadImage(file);
      setImageUrl(result.url);
    } catch {
      alert("Image upload failed");
      setPreview(null);
    }
    setUploading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      description,
      price: parseFloat(price),
      category,
      image: imageUrl || null,
      available,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Dish Name</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
          placeholder="Enter dish name"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Description</label>
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary resize-none"
          placeholder="Describe the dish"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Price ($)</label>
          <input
            type="number"
            required
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
            placeholder="0.00"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Photo</label>
        <div className="flex items-center gap-4">
          {preview ? (
            <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-border">
              <Image src={preview} alt="Preview" fill className="object-cover" />
              <button
                type="button"
                onClick={() => {
                  setPreview(null);
                  setImageUrl("");
                  if (fileRef.current) fileRef.current.value = "";
                }}
                className="absolute right-1 top-1 rounded-full bg-white p-0.5 shadow"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex h-24 w-24 flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-muted hover:border-primary hover:text-primary transition-colors"
            >
              <Upload className="mb-1 h-5 w-5" />
              <span className="text-[10px]">Upload</span>
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
          {uploading && <span className="text-xs text-muted">Uploading...</span>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="available"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
          className="h-4 w-4 rounded accent-primary"
        />
        <label htmlFor="available" className="text-sm font-medium">
          Available for ordering
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-card transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={uploading}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-light transition-colors disabled:opacity-50"
        >
          {dish ? "Update Dish" : "Add Dish"}
        </button>
      </div>
    </form>
  );
}
