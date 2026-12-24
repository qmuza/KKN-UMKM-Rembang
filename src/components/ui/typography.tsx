import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

const typographyVariants = cva("", {
  variants: {
    variant: {
      display: "font-heading text-display font-medium text-balance sm:text-display-lg",
      h1: "font-heading text-2xl font-semibold tracking-tight text-balance",
      h2: "font-heading text-2xl font-semibold tracking-tight text-balance",
      h3: "text-lg font-semibold",
      h4: "text-base font-semibold",
      lead: "text-lg text-pretty text-muted-foreground",
      body: "text-base text-pretty",
      label: "text-base font-medium",
      muted: "text-base text-muted-foreground",
      caption: "text-sm text-muted-foreground",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    clamp: {
      1: "line-clamp-1 break-words",
      2: "line-clamp-2 break-words",
      3: "line-clamp-3 break-words",
      truncate: "truncate",
    },
    tabular: {
      true: "tabular-nums",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

type TypographyVariant = NonNullable<VariantProps<typeof typographyVariants>["variant"]>;
type TypographyElement = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div" | "dd";

const defaultElement: Record<TypographyVariant, TypographyElement> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  label: "p",
  muted: "p",
  caption: "p",
};

type TypographyProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof typographyVariants> & {
    as?: TypographyElement;
  };

function Typography({
  as,
  variant = "body",
  align,
  clamp,
  tabular,
  className,
  ...props
}: TypographyProps) {
  const Component = as ?? defaultElement[variant ?? "body"];

  return (
    <Component
      data-slot="typography"
      className={cn(typographyVariants({ variant, align, clamp, tabular, className }))}
      {...props}
    />
  );
}

export { Typography, typographyVariants };
