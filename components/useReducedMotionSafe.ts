"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const subscribe = () => () => {};

/**
 * The visitor's "reduce motion" setting, but only after the page has loaded in the
 * browser. Returns `null` during the server render and hydration so the server HTML and the first
 * browser render match (avoids a React hydration mismatch).
 */
export function useReducedMotionSafe(): boolean | null {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  return mounted ? Boolean(reduce) : null;
}
