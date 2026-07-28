"use client";

import { useSyncExternalStore } from "react";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * True once the page has scrolled past `threshold` pixels.
 *
 * `useSyncExternalStore` reads the real scroll position on the very first
 * client render, so a page restored mid-scroll paints in the correct state
 * without a setState-in-effect round trip.
 */
export function useScrolledPast(threshold: number) {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > threshold,
    () => false,
  );
}
