"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { useInView } from "framer-motion";
import { card } from "./ui";

type Props = {
  index: number; // position in the grid (kept for callers)
  reduce: boolean | null;
  children: (inView: boolean) => React.ReactNode;
  className?: string;
};

/**
 * Card shell used by Volume. The card is always visible (server render, print, screenshots);
 * it passes `inView` to its children so they can start their own animation (counting) the
 * first time the card scrolls into view.
 */
const FadeCard = forwardRef<HTMLLIElement, Props>(function FadeCard({ children, className = "" }, outer) {
  const ref = useRef<HTMLLIElement>(null);
  useImperativeHandle(outer, () => ref.current as HTMLLIElement);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <li ref={ref} className={`${card.item} ${className}`}>
      {children(inView)}
    </li>
  );
});

export default FadeCard;
