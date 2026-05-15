import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";

import { MobileNav } from "@/components/layout/mobile-nav";

const navItems: { href: Route; label: string }[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/upload", label: "Upload" },
  { href: "/uploads", label: "History" },
  { href: "/chat", label: "Coach" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
  { href: "/subscribe", label: "Upgrade" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-hero-radial">
      <div className="mx-auto flex min-h-screen max-w-6xl gap-8 px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <aside className="surface sticky top-6 hidden h-fit w-72 rounded-[32px] p-6 md:block">
          <div className="space-y-6">
            <div>
              <Link className="text-lg font-semibold tracking-[0.18em] text-text" href="/dashboard">
                METABALINE
              </Link>
              <p className="mt-2 text-sm text-muted">
                Metabolic alignment through calmer, context-aware insights.
              </p>
            </div>
            <nav className="grid gap-2 text-sm">
              {navItems.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-2xl px-4 py-3 text-muted transition hover:bg-panelSoft hover:text-text"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <main className="w-full space-y-6 pb-12">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
