import Link from "next/link";

import { Card } from "@/components/ui/card";

export function CtaCard() {
  return (
    <Card className="bg-gradient-to-br from-panel to-glow">
      <p className="text-xs uppercase tracking-[0.28em] text-accent">Pro insight</p>
      <h3 className="mt-3 text-2xl font-semibold text-text">Want deeper insight over time?</h3>
      <p className="mt-3 max-w-xl text-sm text-muted">
        Unlock richer cross-context analysis, longer history, and more coach depth without changing the calm tone of the experience.
      </p>
      <Link
        href="/subscribe"
        className="mt-5 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-canvas"
      >
        Explore Pro
      </Link>
    </Card>
  );
}
