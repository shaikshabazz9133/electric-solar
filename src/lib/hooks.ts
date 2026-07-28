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

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Framer's own `useReducedMotion` reads the media query during the first client
 * render, which does not match the server render for anyone who has reduced
 * motion on — every component that branches on it then hydrates dirty.
 *
 * `useSyncExternalStore` fixes that properly: React hydrates with the server
 * snapshot (`false`), then re-renders with the real value on the very next
 * commit. Use this everywhere instead of the Framer hook.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
