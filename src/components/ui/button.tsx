import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Slot } from "radix-ui";

const buttonVariants = cva("control", {
  variants: {
    variant: {
      default: "pill",
      secondary: "pill secondary",
      outline: "pill outline",
      link: "text-link",
      ghost: "ghost",
      round: "circle",
    },
    size: { default: "", icon: "icon", sm: "compact" },
  },
  defaultVariants: { variant: "default", size: "default" },
});
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
