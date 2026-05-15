import { getStripe } from "@/lib/stripe/config";

export async function createCheckoutSession({
  customerEmail,
  priceId,
  successUrl,
  cancelUrl
}: {
  customerEmail: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  return getStripe().checkout.sessions.create({
    mode: "subscription",
    customer_email: customerEmail,
    line_items: [
      {
        price: priceId,
        quantity: 1
      }
    ],
    success_url: successUrl,
    cancel_url: cancelUrl
  });
}
