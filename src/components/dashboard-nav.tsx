"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Home" },
  { href: "/dashboard/bookings", label: "Bookings" },
  { href: "/dashboard/availability", label: "Availability" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function DashboardNav({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex flex-wrap items-center gap-1", className)}>
      {links.map(({ href, label }) => {
        const active =
          href === "/dashboard"
            ? pathname === href || pathname.startsWith("/dashboard/event-types")
            : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            data-active={active}
            className={cn(
              "nav-link rounded-full px-3 py-2 text-base font-medium transition-colors md:px-5",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
