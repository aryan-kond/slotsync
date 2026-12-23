import Link from "next/link";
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
  return (
    <nav className={cn("flex items-center gap-5 md:gap-8", className)}>
      {items.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          data-active={href === activeHref}
          className="nav-link nv-double"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
