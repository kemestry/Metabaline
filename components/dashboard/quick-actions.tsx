import Link from "next/link";
import type { Route } from "next";

import { Card } from "@/components/ui/card";

const actions: { href: Route; label: string }[] = [
  { href: "/upload?type=meal", label: "Upload Meal" },
  { href: "/upload?type=bloodwork", label: "Upload Blood Work" },
  { href: "/upload?type=supplement", label: "Log Supplements" },
  { href: "/chat", label: "Ask Coach" }
];

export function QuickActions() {
  return (
    <Card>
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.28em] text-accent">Quick actions</p>
        <h2 className="mt-2 text-xl font-semibold text-text">Start with what you have today</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="rounded-3xl border border-line bg-panelSoft p-4 text-sm text-text transition hover:border-accent hover:bg-glow"
          >
            {action.label}
          </Link>
        ))}
      </div>
    </Card>
  );
}
