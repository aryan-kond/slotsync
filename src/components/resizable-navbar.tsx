"use client";

import { useSyncExternalStore } from "react";
import { NavGroup, type NavItem } from "@/components/nav-group";
import { cn } from "@/lib/utils";

export type { NavItem };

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
          "mx-auto flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 transition-all duration-300 ease-out",
          compact
            ? "border-foreground/10 rounded-3xl border bg-white px-4 py-2 shadow-lg shadow-black/5 md:rounded-full md:pr-3 md:pl-6"
            : "px-2 py-3 md:px-4",
        )}
      >
        <div className="shrink-0">{logo}</div>
        <div className="order-last flex w-full justify-center md:order-none md:w-auto">
          <NavGroup items={items} activeHref={activeHref} />
        </div>
        <div className="shrink-0">{cta}</div>
      </div>
    </header>
  );
}
