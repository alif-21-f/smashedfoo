"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import type { ArtKind } from "@/lib/art";

export default function AddToCartButton({
  menuItemId,
  name,
  price,
  art,
}: {
  menuItemId: string;
  name: string;
  price: number;
  art: ArtKind;
}) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem({ menuItemId, name, price, art });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      onClick={handleClick}
      className="mt-3 w-full rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
    >
      {added ? "Added ✓" : "Add to cart"}
    </button>
  );
}
