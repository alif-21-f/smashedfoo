import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function sendOrderConfirmationEmail(params: {
  to: string;
  customerName: string;
  orderId: string;
  items: { name: string; quantity: number; priceAtPurchase: number }[];
  total: number;
  deliveryAddress: string;
  orderUrl: string;
}) {
  const resend = getResend();
  if (!resend) {
    console.log(`[email] Skipped order confirmation for ${params.to} — RESEND_API_KEY not configured.`);
    return;
  }

  const orderNumber = params.orderId.slice(-8).toUpperCase();

  const itemsHtml = params.items
    .map(
      (i) => `
        <tr>
          <td style="padding:6px 0;color:#1c1512;">${i.quantity} &times; ${i.name}</td>
          <td style="padding:6px 0;text-align:right;color:#1c1512;">$${(i.priceAtPurchase * i.quantity).toFixed(2)}</td>
        </tr>`
    )
    .join("");

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "SmashedFoo <onboarding@resend.dev>",
      to: params.to,
      subject: `Order confirmed — #${orderNumber}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;">
          <h2 style="color:#6f1f18;margin-bottom:4px;">Thanks, ${params.customerName}!</h2>
          <p style="color:#1c1512;">Your SmashedFoo order <strong>#${orderNumber}</strong> has been received.</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;">
            ${itemsHtml}
            <tr>
              <td style="padding-top:10px;font-weight:bold;border-top:1px solid #ddd;color:#1c1512;">Total</td>
              <td style="padding-top:10px;font-weight:bold;text-align:right;border-top:1px solid #ddd;color:#1c1512;">$${params.total.toFixed(2)}</td>
            </tr>
          </table>
          <p style="color:#1c1512;">Delivering to: ${params.deliveryAddress}</p>
          <p style="margin-top:20px;">
            <a href="${params.orderUrl}" style="background:#b23a2c;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:bold;">
              Track your order
            </a>
          </p>
        </div>
      `,
    });
  } catch (err) {
    console.error("[email] Failed to send order confirmation:", err);
  }
}
