import * as React from "react";
import { cn } from "@/lib/utils";

export function MacDots({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute top-3.5 left-5 flex gap-1.5", className)}
    >
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

export function Card({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "border-foreground/10 text-card-foreground relative flex flex-col gap-6 rounded-3xl border bg-white py-6 shadow-sm",
        className,
      )}
      {...props}
    >
      <MacDots />
      {children}
    </div>
  );
}
