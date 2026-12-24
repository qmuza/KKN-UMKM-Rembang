"use client";

import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { Input as InputPrimitive } from "@ui-sdk/react/input";
import { cn } from "cn";
import { useEffect, useRef } from "react";

type SearchInputProps = {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  label: string;
  shortcut?: boolean;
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
        "flex h-9 w-full items-center rounded-lg border border-input bg-background transition-colors duration-150 focus-within:border-ring focus-within:ring-1 focus-within:ring-ring",
        className,
      )}
    >
      <div className="flex h-full min-w-0 flex-1 items-center px-3">
        <HugeiconsIcon
          icon={Search01Icon}
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 shrink-0 text-muted-foreground"
        />
        <InputPrimitive
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          aria-label={label}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={placeholder}
          className="h-full w-full min-w-0 bg-transparent px-2 text-lg outline-none placeholder:text-placeholder md:text-base [&::-webkit-search-cancel-button]:hidden"
        />
        {/* Both stay mounted and share one spot, so quick typing and clearing never makes it jump. */}
        <span className="relative size-5 shrink-0">
          {shortcut && (
            <kbd
              aria-hidden="true"
              className={cn(
                "absolute inset-0 hidden items-center justify-center rounded-sm bg-muted text-xs text-muted-foreground transition-[scale,opacity] duration-150 ease-out sm:flex",
                value && "scale-90 opacity-0 duration-100",
              )}
            >
              /
            </kbd>
          )}
          <ButtonPrimitive
            type="button"
            aria-label="Hapus pencarian"
            inert={!value}
            className={cn(
              "absolute inset-0 flex items-center justify-center rounded-sm bg-muted text-muted-foreground transition-[scale,opacity,color] duration-150 ease-out outline-none after:absolute after:-inset-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-95",
              !value && "scale-90 opacity-0 duration-100",
            )}
            onClick={() => {
              onValueChange("");
              inputRef.current?.focus();
            }}
          >
            <HugeiconsIcon
              icon={Cancel01Icon}
              aria-hidden="true"
              strokeWidth={2}
              className="size-3"
            />
          </ButtonPrimitive>
        </span>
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
        "inline-flex h-full shrink-0 items-center gap-1.5 rounded-r-lg px-3 text-base whitespace-nowrap text-foreground transition-colors duration-150 outline-none select-none hover:bg-muted focus-visible:bg-muted aria-expanded:bg-muted [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}
