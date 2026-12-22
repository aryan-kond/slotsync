"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: string };

function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}

export function ResizableNavbar({
  items,
  activeHref,
  logo,
  cta,
  threshold = 24,
  compactWidth = 880,
}: {
  items: NavItem[];
  activeHref?: string;
  logo: React.ReactNode;
  cta: React.ReactNode;
  threshold?: number;
  compactWidth?: number;
}) {
  const compact = useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  );

  return (
    <header className="sticky top-0 z-50 px-4 pt-3">
      <div
        style={{ maxWidth: compact ? compactWidth : 1152 }}
        className={cn(
          "mx-auto flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 transition-all duration-300 ease-out",
          compact
            ? "border-foreground/10 rounded-3xl border bg-white px-4 py-2 shadow-lg shadow-black/5 md:rounded-full md:pr-2 md:pl-6"
            : "px-2 py-3 md:px-4",
        )}
      >
        <div className="shrink-0">{logo}</div>

        <nav className="order-last flex w-full items-center justify-center gap-1 md:order-none md:w-auto">
          {items.map(({ label, href }) => {
            const active = href === activeHref;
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

        <div className="shrink-0">{cta}</div>
      </div>
    </header>
  );
}
