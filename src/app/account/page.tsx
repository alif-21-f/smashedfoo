"use client";

import useSWR from "swr";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: { id: string; name: string; quantity: number }[];
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Awaiting payment",
  PAID: "Payment confirmed",
  PREPARING: "Preparing",
  READY: "Ready",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export default function AccountPage() {
  const { status } = useSession();
  const router = useRouter();
  const { data } = useSWR<{ orders?: Order[] }>("/api/orders", fetcher, { refreshInterval: 10000 });

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/account");
  }, [status, router]);

  if (status !== "authenticated") return null;

  return (
    <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-black text-brand-dark">My Orders</h1>

      {!data?.orders?.length && <p className="mt-6 text-foreground/70">You haven&apos;t placed any orders yet.</p>}

      <div className="mt-6 flex flex-col gap-4">
        {data?.orders?.map((order) => (
          <Link
            key={order.id}
            href={`/order/${order.id}`}
            className="flex items-center justify-between rounded-xl border border-black/10 bg-card p-4 hover:border-brand dark:border-white/10"
          >
            <div>
              <p className="font-bold">Order #{order.id.slice(-8).toUpperCase()}</p>
              <p className="text-sm text-foreground/70">
                {order.items.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
              </p>
              <p className="mt-1 text-xs text-foreground/50">{new Date(order.createdAt).toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-brand">${order.total.toFixed(2)}</p>
              <p className="text-xs font-semibold">{STATUS_LABELS[order.status] ?? order.status}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
