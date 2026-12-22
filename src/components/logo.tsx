import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "full",
  className,
  href = "/",
}: {
  variant?: "full" | "icon";
  className?: string;
  href?: string;
}) {
  const full = variant === "full";

  return (
    <Link href={href} aria-label="SlotSync home" className="inline-flex shrink-0">
      <Image
        src={full ? "/logo.svg" : "/logo-icon.svg"}
        alt="SlotSync"
        width={full ? 188 : 48}
        height={48}
        unoptimized
        priority
        className={cn(full ? "h-9 w-auto" : "size-9", className)}
      />
    </Link>
  );
}
