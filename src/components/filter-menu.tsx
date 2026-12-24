"use client";

import { ArrowDown01Icon, FilterHorizontalIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchInputAddonButton } from "@/components/ui/search-input";

type FilterMenuProps = {
  label: string;
  value: string;
  options: { value: string; label: string; count?: number }[];
  onValueChange: (value: string) => void;
};

/** A single-choice filter that sits in the `endAddon` of a SearchInput. */
export function FilterMenu({ label, value, options, onValueChange }: FilterMenuProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <SearchInputAddonButton type="button" aria-label={`${label}: ${selected?.label ?? ""}`} />
        }
      >
        <HugeiconsIcon icon={FilterHorizontalIcon} aria-hidden="true" strokeWidth={1.75} />
        <span className="max-w-32 truncate">{selected?.label}</span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          aria-hidden="true"
          className="text-muted-foreground"
          strokeWidth={1.75}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value} closeOnSelect>
              {option.label}
              {option.count !== undefined && (
                <span className="text-muted-foreground tabular-nums">{option.count}</span>
              )}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
