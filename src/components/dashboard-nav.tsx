"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navLinkBase } from "@/lib/nav-styles";

const links = [
  { href: "/dashboard", label: "Event types" },
  { href: "/dashboard/bookings", label: "Bookings" },
  { href: "/dashboard/availability", label: "Availability" },
  { href: "/dashboard/settings", label: "Settings" },
];

export function DashboardNav({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex items-center gap-5 md:gap-8", className)}>
      {links.map(({ href, label }) => {
        const active =
          href === "/dashboard"
            ? pathname === href || pathname.startsWith("/dashboard/event-types")
            : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              navLinkBase,
              active ? "text-foreground after:w-full" : "text-muted-foreground",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
