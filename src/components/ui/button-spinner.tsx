"use client";

import { Loading02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { AnimatePresence, motion as m } from "motion/react";
import type { ReactNode } from "react";

type SpinnerSize = "sm" | "md";

function ButtonSpinner({
  loading = false,
  size = "md",
}: {
  loading?: boolean;
  size?: SpinnerSize;
}) {
  return (
    <AnimatePresence initial={false}>
      {loading && (
        <m.span
          key="button-spinner"
          aria-hidden="true"
          initial={{ width: 0, opacity: 0, x: 8, marginRight: -6 }}
          animate={{ width: "auto", opacity: 1, x: 0, marginRight: 0 }}
          exit={{ width: 0, opacity: 0, x: 8, marginRight: -6 }}
          transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          className="inline-flex shrink-0 items-center justify-center overflow-hidden"
        >
          <HugeiconsIcon
            icon={Loading02Icon}
            strokeWidth={2}
            className={cn(
              size === "sm" ? "size-3.5" : "size-4",
              "shrink-0 motion-safe:animate-spin",
            )}
          />
        </m.span>
      )}
    </AnimatePresence>
  );
}

export type ButtonContentProps = {
  icon?: ReactNode;
  iconPosition?: "start" | "end";
};

export function ButtonContent({
  children,
  icon,
  iconPosition = "start",
  loading,
  size,
}: ButtonContentProps & {
  children: ReactNode;
  loading: boolean;
  size: SpinnerSize;
}) {
  const indicator = icon ? (
    <span
      aria-hidden="true"
      data-loading={loading ? "" : undefined}
      className="group/button-icon relative inline-flex shrink-0"
    >
      <span className="inline-flex transition-[opacity,translate] duration-180 group-data-[loading]/button-icon:-translate-y-1 group-data-[loading]/button-icon:opacity-0 motion-reduce:transition-none">
        {icon}
      </span>
      <span className="absolute inset-0 flex translate-y-1 items-center justify-center opacity-0 transition-[opacity,translate] duration-180 group-data-[loading]/button-icon:translate-y-0 group-data-[loading]/button-icon:opacity-100 motion-reduce:transition-none">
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
  ) : (
    <ButtonSpinner loading={loading} size={size} />
  );

  return (
    <>
      {iconPosition === "start" && indicator}
      {children}
      {iconPosition === "end" && indicator}
    </>
  );
}
