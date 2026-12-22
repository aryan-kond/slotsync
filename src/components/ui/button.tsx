import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // primary: blue text
        default: "[--ink:#006bff]",
        slot: "[--ink:#006bff]",
        // secondary: black text
        secondary: "[--ink:#0b0b0b]",
        outline: "[--ink:#0b0b0b]",
        ghost: "[--ink:#0b0b0b]",
        // delete actions: red text
        destructive: "[--ink:#dc2626]",
        danger: "[--ink:#dc2626]",
      },
      size: {
        default: "",
        sm: "",
        lg: "",
        icon: "w-12 min-w-0 px-0",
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
