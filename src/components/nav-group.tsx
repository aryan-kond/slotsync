"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: string };

export function NavGroup({
  items,
  activeHref,
  className,
}: {
  items: NavItem[];
  activeHref?: string;
  className?: string;
}) {
  const group = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  const moveTo = useCallback((href: string | undefined, instant = false) => {
    const ind = indicator.current;
    if (!ind) return;
    const el = href ? group.current?.querySelector<HTMLElement>(`[data-href="${href}"]`) : null;
    if (!el) {
      ind.style.opacity = "0";
      return;
    }
    if (instant) ind.style.transition = "none";
    ind.style.setProperty("--gx", `${el.offsetLeft}px`);
    ind.style.setProperty("--gw", `${el.offsetWidth}px`);
    ind.style.opacity = "1";
    if (instant) {
      void ind.offsetWidth; // flush so the jump isn't animated
      ind.style.transition = "";
    }
  }, []);

  useEffect(() => {
    const place = () => moveTo(activeHref, true);
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  }, [activeHref, moveTo]);

  return (
    <div ref={group} onMouseLeave={() => moveTo(activeHref)} className={cn("nv-group", className)}>
      <span ref={indicator} className="nv-group__indicator" aria-hidden />
      {items.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          data-href={href}
          data-active={href === activeHref}
          onMouseEnter={() => moveTo(href)}
          onFocus={() => moveTo(href)}
          onBlur={() => moveTo(activeHref)}
          className="nv-group__item"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
