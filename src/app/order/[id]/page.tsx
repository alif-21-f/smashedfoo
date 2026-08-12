"use client";

import useSWR from "swr";
import { useParams } from "next/navigation";
import Link from "next/link";

const STEPS = [
  { key: "PENDING", label: "Order placed" },
  { key: "PAID", label: "Payment confirmed" },
  { key: "PREPARING", label: "Preparing" },
  { key: "READY", label: "Ready" },
  { key: "OUT_FOR_DELIVERY", label: "Out for delivery" },
  { key: "DELIVERED", label: "Delivered" },
];

const fetcher = (url: string) => fetch(url).then((res) => res.json());

type OrderItem = { id: string; name: string; quantity: number; priceAtPurchase: number };
type Order = {
  id: string;
  status: string;
  total: number;
  deliveryAddress: string;
  phone: string;
  items: OrderItem[];
};

export default function OrderTrackingPage() {
  const params = useParams<{ id: string }>();
  const { data, error } = useSWR<{ order?: Order; error?: string }>(
    `/api/orders/${params.id}`,
    fetcher,
    { refreshInterval: 5000 }
  );

  if (error || data?.error) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-lg font-bold text-brand">{data?.error ?? "Couldn't load this order."}</p>
        <Link href="/" className="mt-4 text-brand underline">
          Go home
        </Link>
      </div>
    );
  }

  if (!data?.order) {
    return <div className="flex-1 px-4 py-24 text-center">Loading order...</div>;
  }

  const order = data.order;
  const isCancelled = order.status === "CANCELLED";
  const currentStepIndex = STEPS.findIndex((s) => s.key === order.status);

  return (
    <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-12">
      <h1 className="text-2xl font-black text-brand-dark">Order #{order.id.slice(-8).toUpperCase()}</h1>

      {isCancelled ? (
        <p className="mt-6 rounded-lg bg-red-100 px-4 py-3 font-semibold text-brand-dark">
          This order was cancelled.
        </p>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          {STEPS.map((step, i) => {
            const reached = currentStepIndex >= i;
            return (
              <div key={step.key} className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                    reached ? "bg-brand text-white" : "bg-black/10 text-foreground/40 dark:bg-white/10"
                  }`}
                >
                  {reached ? "✓" : i + 1}
                </span>
                <span className={reached ? "font-semibold" : "text-foreground/50"}>{step.label}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-black/10 bg-card p-4 dark:border-white/10">
        <h2 className="font-bold">Order details</h2>
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between py-1 text-sm">
            <span>
              {item.quantity} &times; {item.name}
            </span>
            <span>${(item.priceAtPurchase * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t border-black/10 pt-2 font-bold dark:border-white/10">
          <span>Total</span>
          <span className="text-brand">${order.total.toFixed(2)}</span>
        </div>
        <p className="mt-3 text-sm text-foreground/70">Delivering to: {order.deliveryAddress}</p>
        <p className="text-sm text-foreground/70">Phone: {order.phone}</p>
      </div>
    </div>
  );
}
