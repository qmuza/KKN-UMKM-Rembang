"use client";

import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

import { ButtonContent, type ButtonContentProps } from "@/components/ui/button-spinner";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-[scale,color,background-color] duration-150 ease-[var(--ease-out)] outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "btn-emphasis text-primary-foreground [--emphasis:var(--primary)] hover:btn-emphasis-hover",
        outline:
          "bg-background text-foreground shadow-xs ring-1 ring-line hover:bg-muted aria-expanded:bg-muted",
        inverse: "bg-primary-foreground text-primary shadow-xs hover:bg-primary-foreground/90",
        bracket: "bg-foreground/15 brackets text-foreground hover:bg-foreground/25",
        ghost: "text-foreground hover:bg-muted aria-expanded:bg-muted",
        destructive:
          "btn-emphasis text-primary-foreground [--emphasis:var(--destructive-fill)] hover:btn-emphasis-hover",
      },
      size: {
        default: "h-9 gap-1.5 rounded-lg px-3 text-base [&_svg:not([class*='size-'])]:size-4",
        sm: "h-7.5 gap-1 rounded-md px-2.5 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-2 rounded-lg px-4 text-base [&_svg:not([class*='size-'])]:size-4",
        icon: "size-9 rounded-lg [&_svg:not([class*='size-'])]:size-4",
        "icon-sm": "size-7.5 rounded-md [&_svg:not([class*='size-'])]:size-4",
      },
      shape: {
        default: "",
        pill: "rounded-full px-4",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  shape = "default",
  loading = false,
  icon,
  iconPosition,
  disabled,
  children,
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> &
  VariantProps<typeof buttonVariants> &
  ButtonContentProps & {
    loading?: boolean;
  }) {
  const spinnerSize = size === "sm" ? "sm" : "md";
  const isPlainRender = !loading && !icon && props.render !== undefined;

  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, shape, className }))}
      disabled={loading ? true : disabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {typeof children === "function" || isPlainRender ? (
        children
      ) : (
        <ButtonContent icon={icon} iconPosition={iconPosition} loading={loading} size={spinnerSize}>
          {children}
        </ButtonContent>
      )}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
