"use client";

import { useState } from "react";
import useSWR from "swr";
import { FoodArt } from "@/components/FoodArt";
import { artKindForCategory } from "@/lib/art";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const STATUS_OPTIONS = ["PENDING", "PAID", "PREPARING", "READY", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"];

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  deliveryAddress: string;
  phone: string;
  user: { name: string; email: string };
  items: { id: string; name: string; quantity: number }[];
};

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageEmoji: string;
  isAvailable: boolean;
};

type Category = { id: string; name: string; items: MenuItem[] };

export default function AdminDashboard() {
  const [tab, setTab] = useState<"orders" | "menu">("orders");

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-bold text-brand-dark">Admin Dashboard</h1>

      <div className="mt-6 flex gap-2 border-b border-black/10 dark:border-white/10">
        {(["orders", "menu"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 font-semibold capitalize ${
              tab === t ? "border-b-2 border-brand text-brand" : "text-foreground/60"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6">{tab === "orders" ? <OrdersTab /> : <MenuTab />}</div>
    </div>
  );
}

function OrdersTab() {
  const { data, mutate } = useSWR<{ orders?: Order[] }>("/api/admin/orders", fetcher, { refreshInterval: 5000 });

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    mutate();
  }

  if (!data?.orders?.length) return <p className="text-foreground/70">No orders yet.</p>;

  return (
    <div className="flex flex-col gap-4">
      {data.orders.map((order) => (
        <div key={order.id} className="rounded-xl border border-black/10 bg-card p-4 dark:border-white/10">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-bold">Order #{order.id.slice(-8).toUpperCase()}</p>
              <p className="text-sm text-foreground/70">
                {order.user?.name} &middot; {order.user?.email}
              </p>
              <p className="text-sm text-foreground/70">
                {order.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
              </p>
              <p className="text-sm text-foreground/70">📍 {order.deliveryAddress} &middot; 📞 {order.phone}</p>
              <p className="mt-1 text-xs text-foreground/50">{new Date(order.createdAt).toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="mb-2 font-bold text-brand">${order.total.toFixed(2)}</p>
              <select
                value={order.status}
                onChange={(e) => updateStatus(order.id, e.target.value)}
                className="rounded-lg border border-black/15 bg-card px-3 py-2 text-sm dark:border-white/15"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MenuTab() {
  const { data, mutate } = useSWR<{ categories?: Category[] }>("/api/admin/menu", fetcher);
  const [form, setForm] = useState({
    categoryId: "",
    name: "",
    description: "",
    price: "",
    imageEmoji: "🍔",
  });
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  async function toggleAvailable(item: MenuItem) {
    await fetch(`/api/admin/menu/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: !item.isAvailable }),
    });
    mutate();
  }

  async function deleteItem(id: string) {
    setDeleteError("");
    const res = await fetch(`/api/admin/menu/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setDeleteError(data.error ?? "Couldn't delete this item.");
      return;
    }
    mutate();
  }

  async function addItem(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const price = parseFloat(form.price);
    if (!form.categoryId || !form.name || !form.description || Number.isNaN(price) || price <= 0) {
      setError("Please fill in every field with a valid price.");
      return;
    }

    const res = await fetch("/api/admin/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price }),
    });

    if (!res.ok) {
      setError("Couldn't add item.");
      return;
    }

    setForm({ categoryId: form.categoryId, name: "", description: "", price: "", imageEmoji: "🍔" });
    mutate();
  }

  if (!data?.categories) return <p className="text-foreground/70">Loading menu...</p>;

  return (
    <div className="flex flex-col gap-8">
      {deleteError && <p className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-brand-dark">{deleteError}</p>}
      {data.categories.map((category) => (
        <div key={category.id}>
          <h2 className="mb-3 font-bold">{category.name}</h2>
          <div className="flex flex-col gap-2">
            {category.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-black/10 bg-card p-3 dark:border-white/10"
              >
                <div className="flex items-center gap-2">
                  <FoodArt kind={artKindForCategory(category.name)} className="h-8 w-8 shrink-0" />
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-sm text-foreground/60">${item.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1 text-sm">
                    <input type="checkbox" checked={item.isAvailable} onChange={() => toggleAvailable(item)} />
                    Available
                  </label>
                  <button onClick={() => deleteItem(item.id)} className="text-sm text-brand hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="rounded-xl border border-black/10 bg-card p-4 dark:border-white/10">
        <h2 className="mb-3 font-bold">Add a new item</h2>
        <form onSubmit={addItem} className="flex flex-col gap-3">
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="rounded-lg border border-black/15 bg-card px-3 py-2 dark:border-white/15"
          >
            <option value="">Select category</option>
            {data.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-black/15 bg-card px-3 py-2 dark:border-white/15"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="rounded-lg border border-black/15 bg-card px-3 py-2 dark:border-white/15"
          />
          <div className="flex gap-3">
            <input
              placeholder="Price"
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="flex-1 rounded-lg border border-black/15 bg-card px-3 py-2 dark:border-white/15"
            />
            <input
              placeholder="Emoji"
              value={form.imageEmoji}
              onChange={(e) => setForm({ ...form, imageEmoji: e.target.value })}
              className="w-20 rounded-lg border border-black/15 bg-card px-3 py-2 text-center dark:border-white/15"
            />
          </div>
          {error && <p className="text-sm text-brand">{error}</p>}
          <button
            type="submit"
            className="rounded-full bg-brand px-6 py-2 font-bold text-white hover:bg-brand-dark"
          >
            Add item
          </button>
        </form>
      </div>
    </div>
  );
}
