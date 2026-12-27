import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
function ToggleGroup({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      className={cn("switcher", className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Root>
  );
}
function ToggleGroupItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn("choice", className)}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}
export { ToggleGroup, ToggleGroupItem };
