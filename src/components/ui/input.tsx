import { Input as InputPrimitive } from "@ui-sdk/react/input";
import { cn } from "cn";
import * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      type={type}
      className={cn(
        "h-9 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-lg transition-colors outline-none placeholder:text-placeholder focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive md:text-base",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
