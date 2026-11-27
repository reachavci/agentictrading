"use client";

import { useState } from "react";
import { hero } from "@/content/site";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

function Item({ text }: { text: string }) {
  return (
    <li className="shrink-0 whitespace-nowrap rounded-pill border border-line bg-surface px-4 py-2 font-mono text-[13px] text-ink">{text}</li>
  );
}

/**
 * Slow scrolling row of example commands. Pauses on hover and with the pause button.
 * Reduced motion: a static, wrapped row (no duplicate copy, no movement).
 */
export default function Marquee() {
  const reduce = useReducedMotionSafe();
  const [paused, setPaused] = useState(false);
  const items = hero.marquee;

  if (reduce) {
    return (
      <ul aria-label={hero.marqueeLabel} className="mx-auto flex max-w-[1000px] flex-wrap justify-center gap-2 px-5 sm:px-8">
        {items.map((t) => (
          <Item key={t} text={t} />
        ))}
      </ul>
    );
  }

  return (
    <div className="group relative flex items-center gap-3">
      <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className={`flex w-max animate-marquee gap-2 group-hover:[animation-play-state:paused] ${paused ? "[animation-play-state:paused]" : ""}`}>
          <ul aria-label={hero.marqueeLabel} className="flex gap-2 pr-2">
            {items.map((t) => (
              <Item key={t} text={t} />
            ))}
          </ul>
          {/* Second copy for a seamless loop */}
          <ul aria-hidden="true" className="flex gap-2 pr-2">
            {items.map((t) => (
              <Item key={t} text={t} />
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? hero.marqueePlay : hero.marqueePause}
        aria-pressed={paused}
        className="mr-5 flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-line bg-surface text-ink transition-colors hover:border-ink-muted sm:mr-8"
      >
        {paused ? (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><path d="M5 3.5v9l7-4.5z" /></svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z" /></svg>
        )}
      </button>
    </div>
  );
}
