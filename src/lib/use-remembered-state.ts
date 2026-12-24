import { useState } from "react";

const remembered = new Map<string, string>();

/** State that survives leaving a page and coming back to it, until the site is reloaded. */
export function useRememberedState(key: string, initial: string) {
  const [value, setValue] = useState(() => remembered.get(key) ?? initial);

  function remember(next: string) {
    remembered.set(key, next);
    setValue(next);
  }

  return [value, remember] as const;
}
