import { useState } from "react";

/** Creates a hook for state that outlives its page, so it is still there on the way back. */
export function createRememberedState<T>(initial: T) {
  let remembered = initial;

  function useRememberedState() {
    const [value, setValue] = useState(remembered);

    function remember(next: T) {
      remembered = next;
      setValue(next);
    }

    return [value, remember] as const;
  }

  /** Starts over the next time the page opens. */
  function forget() {
    remembered = initial;
  }

  return [useRememberedState, forget] as const;
}
