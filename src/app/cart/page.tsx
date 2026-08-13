"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { FoodArt, CartIcon } from "@/components/FoodArt";

export default function CartPage() {
  const { items, setQuantity, removeItem, totalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <CartIcon className="h-12 w-12 text-brand/50" />
        <h1 className="mt-4 text-2xl text-brand-dark">Your cart is empty</h1>
        <Link
          href="/menu"
          className="mt-6 rounded-lg bg-brand px-6 py-3 font-bold text-white shadow-sm hover:bg-brand-dark"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
      <h1 className="text-2xl text-brand-dark">Your Cart</h1>

      <div className="mt-6 flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.menuItemId}
            className="flex items-center gap-4 rounded-xl border border-black/10 bg-card p-4 dark:border-white/10"
          >
            <FoodArt kind={item.art} className="h-14 w-14 shrink-0" />
            <div className="flex-1">
              <p className="font-bold">{item.name}</p>
              <p className="text-sm text-foreground/70">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(item.menuItemId, item.quantity - 1)}
                className="h-8 w-8 rounded-full border border-black/15 font-bold dark:border-white/20"
                aria-label={`Decrease ${item.name} quantity`}
              >
                -
              </button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => setQuantity(item.menuItemId, item.quantity + 1)}
                className="h-8 w-8 rounded-full border border-black/15 font-bold dark:border-white/20"
                aria-label={`Increase ${item.name} quantity`}
              >
                +
              </button>
            </div>
            <p className="w-20 text-right font-bold">${(item.price * item.quantity).toFixed(2)}</p>
            <button
              onClick={() => removeItem(item.menuItemId)}
              className="text-foreground/40 hover:text-brand"
              aria-label={`Remove ${item.name}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-6 dark:border-white/10">
        <span className="text-lg font-bold">Total</span>
        <span className="text-xl font-bold text-brand">${totalPrice().toFixed(2)}</span>
      </div>

      <Link
        href="/checkout"
        className="mt-6 block w-full rounded-lg bg-brand px-6 py-3 text-center font-bold text-white shadow-sm hover:bg-brand-dark"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
