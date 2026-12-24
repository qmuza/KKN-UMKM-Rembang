"use client";

import * as AutocompletePrimitive from "@ui-sdk/react/autocomplete";
import { cn } from "cn";
import * as React from "react";

import { Input } from "@/components/ui/input";

function Autocomplete({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Autocomplete>) {
  return (
    <AutocompletePrimitive.Autocomplete
      announcement={(change) =>
        change.type === "results" && change.count > 0
          ? `${change.count} pilihan`
          : "Tidak ada pilihan"
      }
      {...props}
    />
  );
}

function AutocompleteInput({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteInput>) {
  return <AutocompletePrimitive.AutocompleteInput render={<Input />} {...props} />;
}

function AutocompleteContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteContent>) {
  return (
    <AutocompletePrimitive.AutocompleteContent
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-h-(--available-height) w-(--anchor-width) overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-line transition-opacity duration-150 ease-[var(--ease-out)] outline-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

function AutocompleteList({
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteList>) {
  return <AutocompletePrimitive.AutocompleteList {...props} />;
}

function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.AutocompleteItem>) {
  return (
    <AutocompletePrimitive.AutocompleteItem
      className={cn(
        "flex cursor-[var(--cursor-interactive)] items-center rounded-md px-2 py-1.5 text-base select-none data-highlighted:bg-accent",
        className,
      )}
      {...props}
    />
  );
}

export { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem, AutocompleteList };
