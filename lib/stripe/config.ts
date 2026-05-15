import Stripe from "stripe";

let stripeClient: Stripe | null = null;

export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-02-24.acacia"
    });
  }

  return stripeClient;
}

export const pricing = {
  monthly: {
    label: "Monthly",
    amount: "$9.99",
    priceId: process.env.STRIPE_PRICE_MONTHLY || ""
  },
  yearly: {
    label: "Yearly",
    amount: "$99.99",
    priceId: process.env.STRIPE_PRICE_YEARLY || ""
  }
};
