"use client";

import { useRef, useState } from "react";

/**
 * Keyboard support for a row of tabs (WAI-ARIA tabs pattern, automatic activation):
 * Left/Right (or Up/Down when vertical) move and select, Home/End jump to the ends.
 */
export function useTabs(count: number, { vertical = false, initial = 0 } = {}) {
  const [index, setIndex] = useState(initial);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const next = (i + count) % count;
    setIndex(next);
    refs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const prev = vertical ? "ArrowUp" : "ArrowLeft";
    const next = vertical ? "ArrowDown" : "ArrowRight";
    if (e.key === prev) select(i - 1);
    else if (e.key === next) select(i + 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(count - 1);
    else return;
    e.preventDefault();
  };

  const tabRef = (i: number) => (el: HTMLButtonElement | null) => {
    refs.current[i] = el;
  };

  return { index, setIndex, onKeyDown, tabRef };
}
