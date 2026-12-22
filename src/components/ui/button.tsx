import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "[--bg:#0b3558] [--ink:#fff] [--edge:#0b3558] [--fill:#006bff] [--on:#fff]",
        outline: "[--bg:transparent] [--ink:#0b0b0b] [--edge:#0b0b0b] [--fill:#006bff] [--on:#fff]",
        secondary:
          "[--bg:transparent] [--ink:#0b0b0b] [--edge:#0b0b0b] [--fill:#006bff] [--on:#fff]",
        slot: "[--bg:#fff] [--ink:#006bff] [--edge:#006bff] [--fill:#006bff] [--on:#fff]",
        destructive: "[--bg:#dc2626] [--ink:#fff] [--edge:#dc2626] [--fill:#991b1b] [--on:#fff]",
        danger: "[--bg:transparent] [--ink:#dc2626] [--edge:#dc2626] [--fill:#dc2626] [--on:#fff]",
        ghost:
          "[--bg:transparent] [--ink:#0b0b0b] [--edge:transparent] [--edge-on:transparent] [--fill:#dbeafe] [--on:#006bff]",
      },
      size: {
        default: "h-11 min-w-36 px-7",
        sm: "h-11 min-w-36 px-7",
        lg: "h-11 min-w-36 px-7",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
