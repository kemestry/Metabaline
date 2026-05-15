import Link from "next/link";
import type { Route } from "next";
import { BarChart3, Home, MessageSquare, Settings, Upload } from "lucide-react";

const items: { href: Route; label: string; icon: typeof Home }[] = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/chat", label: "Coach", icon: MessageSquare },
  { href: "/progress", label: "Progress", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function MobileNav() {
  return (
    <nav className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-full border border-line bg-panel/95 p-2 shadow-card backdrop-blur md:hidden">
      <ul className="grid grid-cols-5 gap-1">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              className="flex flex-col items-center gap-1 rounded-full px-2 py-2 text-[11px] text-muted transition hover:bg-panelSoft hover:text-text"
              href={href}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
