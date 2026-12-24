/** For animations CSS cannot switch off, such as moving a map. Call it in the browser only. */
export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
