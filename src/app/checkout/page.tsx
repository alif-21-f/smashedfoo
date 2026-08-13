"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/lib/cart-store";
import { FoodArt } from "@/components/FoodArt";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { items, totalPrice, clear } = useCartStore();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  if (!mounted || status === "loading" || status === "unauthenticated") return null;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-2xl font-bold text-brand-dark">Your cart is empty</p>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
        deliveryAddress: address,
        phone,
      }),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      if (data.orderId) {
        // Order was recorded but Stripe isn't configured yet — send to tracking page anyway.
        clear();
        router.push(`/order/${data.orderId}`);
        return;
      }
      setError(data.error ?? "Something went wrong. Please try again.");
      return;
    }

    clear();
    window.location.href = data.url;
  }

  return (
    <div className="mx-auto w-full max-w-lg flex-1 px-4 py-12">
      <h1 className="text-2xl font-bold text-brand-dark">Checkout</h1>

      <div className="mt-6 rounded-xl border border-black/10 bg-card p-4 dark:border-white/10">
        {items.map((item) => (
          <div key={item.menuItemId} className="flex items-center justify-between gap-3 py-1.5 text-sm">
            <span className="flex items-center gap-2">
              <FoodArt kind={item.art} className="h-8 w-8 shrink-0" />
              {item.quantity} &times; {item.name}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t border-black/10 pt-2 font-bold dark:border-white/10">
          <span>Total</span>
          <span className="text-brand">${totalPrice().toFixed(2)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <textarea
          placeholder="Delivery address"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          className="rounded-lg border border-black/15 bg-card px-4 py-3 outline-none focus:border-brand dark:border-white/15"
        />
        <input
          type="tel"
          placeholder="Phone number"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="rounded-lg border border-black/15 bg-card px-4 py-3 outline-none focus:border-brand dark:border-white/15"
        />
        {error && <p className="text-sm text-brand">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-lg bg-brand px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {loading ? "Redirecting to payment..." : `Pay $${totalPrice().toFixed(2)}`}
        </button>
        <p className="text-center text-xs text-foreground/60">
          Test mode: use card 4242 4242 4242 4242, any future date/CVC.
        </p>
      </form>
    </div>
  );
}
