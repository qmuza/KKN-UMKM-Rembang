"use client";

import { Loading02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import type { ReactNode } from "react";

export type ButtonContentProps = {
  icon?: ReactNode;
  iconPosition?: "start" | "end";
};

/** While loading, a spinner takes the place of the icon, or of the label if there is no icon. */
export function ButtonContent({
  children,
  icon,
  iconPosition = "start",
  loading,
  size,
}: ButtonContentProps & {
  children: ReactNode;
  loading: boolean;
  size: "sm" | "md";
}) {
  const indicator = (
    <span
      aria-hidden={icon ? "true" : undefined}
      data-loading={loading ? "" : undefined}
      className="group/button-icon relative inline-flex shrink-0 gap-[inherit]"
    >
      <span className="inline-flex items-center gap-[inherit] transition-[opacity,translate] duration-180 ease-out group-data-[loading]/button-icon:-translate-y-1 group-data-[loading]/button-icon:opacity-0 motion-reduce:transition-none">
        {icon ?? children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex translate-y-1 items-center justify-center opacity-0 transition-[opacity,translate] duration-180 ease-out group-data-[loading]/button-icon:translate-y-0 group-data-[loading]/button-icon:opacity-100 motion-reduce:transition-none"
      >
        <HugeiconsIcon
          icon={Loading02Icon}
          strokeWidth={2}
          className={cn(
            size === "sm" ? "size-3.5" : "size-4",
            "group-data-[loading]/button-icon:motion-safe:animate-spin",
          )}
        />
      </span>
    </span>
  );

  if (!icon) return indicator;

  return (
    <>
      {iconPosition === "start" && indicator}
      {children}
      {iconPosition === "end" && indicator}
    </>
  );
}
