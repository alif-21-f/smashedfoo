import Stripe from "stripe";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "Stripe isn't configured yet. Add STRIPE_SECRET_KEY to your environment (see .env.local)."
    );
  }
  return new Stripe(key);
}
