"use client";

import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { Input as InputPrimitive } from "@ui-sdk/react/input";
import { cn } from "cn";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";

type SearchInputProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  label: string;
  shortcut?: boolean;
  shape?: "rounded" | "pill";
  endAddon?: React.ReactNode;
  className?: string;
};

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function SearchInput({
  value,
  onValueChange,
  placeholder,
  label,
  shortcut = false,
  shape = "rounded",
  endAddon,
  className,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!shortcut) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      event.preventDefault();
      inputRef.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shortcut]);

  return (
    <div
      data-slot="search-input"
      className={cn(
        "group/search relative flex h-10 w-full items-center border border-input bg-background transition-[background-color,border-color,box-shadow] duration-150 ease-[var(--ease-out)] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20",
        shape === "pill" ? "rounded-full bg-secondary/70 focus-within:bg-background" : "rounded-lg",
        className,
      )}
    >
      <div className="flex h-full min-w-0 flex-1 items-center px-3">
        <HugeiconsIcon
          icon={Search01Icon}
          aria-hidden="true"
          strokeWidth={2}
          className="size-4 shrink-0 text-muted-foreground transition-colors duration-150 group-focus-within/search:text-primary"
        />
        <InputPrimitive
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          aria-label={label}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={placeholder}
          className="h-full w-full min-w-0 bg-transparent px-2.5 text-base outline-none placeholder:text-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        {value ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Hapus pencarian"
            onClick={() => {
              onValueChange("");
              inputRef.current?.focus();
            }}
          >
            <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
          </Button>
        ) : (
          shortcut && (
            <kbd
              aria-hidden="true"
              className="hidden h-5 min-w-5 shrink-0 items-center justify-center rounded border bg-secondary px-1.5 font-mono text-xs text-muted-foreground sm:inline-flex"
            >
              /
            </kbd>
          )
        )}
      </div>
      {endAddon && (
        <div className="flex h-full shrink-0 items-center border-l border-input">{endAddon}</div>
      )}
    </div>
  );
}

export function SearchInputAddonButton({
  className,
  ...props
}: React.ComponentProps<typeof ButtonPrimitive>) {
  return (
    <ButtonPrimitive
      className={cn(
        "inline-flex h-full shrink-0 items-center gap-1.5 rounded-r-lg px-3 text-sm font-medium whitespace-nowrap text-foreground transition-colors duration-150 outline-none select-none hover:bg-secondary focus-visible:bg-secondary [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}
