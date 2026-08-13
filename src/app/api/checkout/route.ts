import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/stripe";
import { sendOrderConfirmationEmail } from "@/lib/email";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        menuItemId: z.string(),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1),
  deliveryAddress: z.string().min(3).max(300),
  phone: z.string().min(5).max(30),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Please log in before checking out." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Your cart or delivery details look invalid." }, { status: 400 });
  }

  const { items, deliveryAddress, phone } = parsed.data;

  const menuItems = await prisma.menuItem.findMany({
    where: { id: { in: items.map((i) => i.menuItemId) }, isAvailable: true },
  });

  if (menuItems.length !== items.length) {
    return NextResponse.json({ error: "Some items in your cart are no longer available." }, { status: 400 });
  }

  const orderItems = items.map((i) => {
    const menuItem = menuItems.find((m) => m.id === i.menuItemId)!;
    return {
      menuItemId: menuItem.id,
      name: menuItem.name,
      quantity: i.quantity,
      priceAtPurchase: menuItem.price,
    };
  });

  const total = orderItems.reduce((sum, i) => sum + i.priceAtPurchase * i.quantity, 0);

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      status: "PENDING",
      total,
      deliveryAddress,
      phone,
      items: { create: orderItems },
    },
  });

  const origin = request.headers.get("origin") ?? process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  let stripe;
  try {
    stripe = getStripe();
  } catch (err) {
    await sendOrderConfirmationEmail({
      to: session.user.email!,
      customerName: session.user.name ?? "there",
      orderId: order.id,
      items: orderItems,
      total,
      deliveryAddress,
      orderUrl: `${origin}/order/${order.id}`,
    });

    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Stripe isn't configured yet.", orderId: order.id },
      { status: 503 }
    );
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: session.user.email ?? undefined,
    line_items: orderItems.map((i) => ({
      price_data: {
        currency: "usd",
        product_data: { name: i.name },
        unit_amount: Math.round(i.priceAtPurchase * 100),
      },
      quantity: i.quantity,
    })),
    metadata: { orderId: order.id },
    success_url: `${origin}/order/${order.id}?success=true`,
    cancel_url: `${origin}/cart`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: checkoutSession.id },
  });

  return NextResponse.json({ url: checkoutSession.url, orderId: order.id });
}
