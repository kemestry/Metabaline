import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    features: ["Image uploads", "Basic analysis", "Limited coach chat"]
  },
  {
    name: "Pro",
    price: "$9.99/mo",
    features: ["Deeper analysis", "Longer history", "Richer coach responses"]
  }
];

export function SubscriptionComparisonCard() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {plans.map((plan) => (
        <Card key={plan.name}>
          <p className="text-sm font-medium text-accent">{plan.name}</p>
          <h3 className="mt-2 text-3xl font-semibold text-text">{plan.price}</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
