import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";

/** The page of this site that a plain click opens in this tab, or null for any other click. */
function getLinkTarget(event: MouseEvent) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return null;

  const link = event.target instanceof Element && event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return null;
  return link.origin === window.location.origin ? link.href : null;
}

/**
 * Holds back links, the back button and closing the tab while `hasChanges` returns true.
 *
 * Next.js cannot block navigation itself, but its links ignore a click that was prevented, and the
 * Navigation API can cancel a step through the history. A browser without that API lets the back
 * button through. Browsers show their own warning before closing the tab.
 */
export function useLeaveGuard(hasChanges: () => boolean) {
  const router = useRouter();
  const [destination, setDestination] = useState<{ go: () => void } | null>(null);
  const leaving = useRef(false);

  const handleClick = useEffectEvent((event: MouseEvent) => {
    const target = getLinkTarget(event);
    if (!target || !hasChanges()) return;

    event.preventDefault();
    setDestination({ go: () => router.push(target) });
  });

  const handleNavigate = useEffectEvent((event: NavigateEvent) => {
    if (event.navigationType !== "traverse" || !event.cancelable) return;
    if (leaving.current || !hasChanges()) return;

    event.preventDefault();
    const { key } = event.destination;
    setDestination({ go: () => window.navigation.traverseTo(key) });
  });

  const handleUnload = useEffectEvent((event: BeforeUnloadEvent) => {
    if (hasChanges()) event.preventDefault();
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    document.addEventListener("click", (event) => handleClick(event), { capture: true, signal });
    window.addEventListener("beforeunload", (event) => handleUnload(event), { signal });
    if ("navigation" in window) {
      window.navigation.addEventListener("navigate", (event) => handleNavigate(event), { signal });
    }

    return () => controller.abort();
  }, []);

  return {
    asking: destination !== null,
    stay: () => setDestination(null),
    leave: () => {
      leaving.current = true;
      destination?.go();
    },
  };
}
