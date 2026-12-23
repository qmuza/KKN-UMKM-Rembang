import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import * as React from "react";

const typographyVariants = cva("", {
  variants: {
    variant: {
      display: "text-4xl font-medium tracking-tight text-balance sm:text-6xl",
      h1: "text-3xl font-medium tracking-tight text-balance",
      h2: "text-3xl font-medium tracking-tight text-balance sm:text-5xl",
      h3: "text-lg font-medium tracking-tight",
      h4: "text-base font-medium tracking-tight",
      lead: "text-lg text-pretty text-muted-foreground",
      body: "text-sm leading-relaxed",
      label: "text-sm font-medium",
      muted: "text-sm text-muted-foreground",
      mono: "font-mono text-xs text-muted-foreground",
      stat: "text-4xl font-medium tracking-tight tabular-nums",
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
  mono: "span",
  stat: "p",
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
