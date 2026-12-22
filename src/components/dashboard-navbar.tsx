"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { ResizableNavbar } from "@/components/resizable-navbar";

const items = [
  { label: "Home", href: "/dashboard" },
  { label: "Bookings", href: "/dashboard/bookings" },
  { label: "Availability", href: "/dashboard/availability" },
  { label: "Settings", href: "/dashboard/settings" },
];

function matches(pathname: string, href: string) {
  return href === "/dashboard"
    ? pathname === href || pathname.startsWith("/dashboard/event-types")
    : pathname.startsWith(href);
}

export function DashboardNavbar({ cta }: { cta: React.ReactNode }) {
  const pathname = usePathname();
  const active = items.find((i) => matches(pathname, i.href))?.href;
  return (
    <ResizableNavbar
      items={items}
      activeHref={active}
      logo={<Logo href="/dashboard" />}
      cta={cta}
    />
  );
}
