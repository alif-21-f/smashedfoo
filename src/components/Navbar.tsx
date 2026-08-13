"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useCartStore } from "@/lib/cart-store";
import { Logo, CartIcon } from "@/components/FoodArt";

export default function Navbar() {
  const { data: session } = useSession();
  const totalItems = useCartStore((s) => s.totalItems());
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-cream/95 backdrop-blur dark:border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-display flex items-center gap-2 text-xl text-brand-dark">
          <Logo className="h-9 w-9" /> SmashedFoo
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          <Link href="/menu" className="hover:text-brand">
            Menu
          </Link>

          {session?.user?.role === "ADMIN" && (
            <Link href="/admin" className="hover:text-brand">
              Admin
            </Link>
          )}

          {session ? (
            <>
              <Link href="/account" className="hover:text-brand">
                My Orders
              </Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} className="hover:text-brand">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-brand">
                Log in
              </Link>
              <Link href="/signup" className="hover:text-brand">
                Sign up
              </Link>
            </>
          )}

          <Link
            href="/cart"
            className="relative flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
          >
            <CartIcon className="h-4 w-4" />
            Cart
            {mounted && totalItems > 0 && (
              <span className="ml-0.5 rounded-full bg-white px-2 text-xs font-bold text-brand-dark">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
