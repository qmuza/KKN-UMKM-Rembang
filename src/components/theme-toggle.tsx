"use client";

import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themes = [
  { value: "light", label: "Terang", icon: Sun03Icon },
  { value: "dark", label: "Gelap", icon: Moon02Icon },
  { value: "system", label: "Ikuti perangkat", icon: ComputerIcon },
];

export function ThemeToggle({ size = "icon" }: { size?: "icon" | "icon-sm" }) {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size={size} aria-label="Tema" />}>
        {/* The server does not know the theme, so CSS picks the icon. */}
        <HugeiconsIcon
          icon={Sun03Icon}
          aria-hidden="true"
          className="size-4.5 dark:hidden"
          strokeWidth={1.75}
        />
        <HugeiconsIcon
          icon={Moon02Icon}
          aria-hidden="true"
          className="hidden size-4.5 dark:block"
          strokeWidth={1.75}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {themes.map(({ value, label, icon }) => (
            <DropdownMenuRadioItem key={value} value={value} closeOnSelect>
              <HugeiconsIcon icon={icon} aria-hidden="true" strokeWidth={1.75} />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
