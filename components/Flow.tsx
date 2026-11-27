"use client";

import { Fragment } from "react";
import { flow } from "@/content/site";
import { useSequence } from "./motion/useSequence";
import Reveal from "./Reveal";
import StatusChip from "./StatusChip";

const CARD_MS = 900; // a card stays highlighted
const MOVE_MS = 700; // the dot travels to the next card
const n = flow.steps.length;

// Steps: 0 reset, then card 0, move 0, card 1, move 1, … card n-1, then a pause before looping.
// The pause (nothing highlighted, no dot) is also the finished state shown with reduced motion.
const STEPS = [600, ...flow.steps.flatMap((_, i) => (i < n - 1 ? [CARD_MS, MOVE_MS] : [CARD_MS + 500])), 2400];
const PAUSE = STEPS.length - 1;

function Connector({ moving, arrived }: { moving: boolean; arrived: boolean }) {
  return (
    <li aria-hidden="true" className="relative mx-auto h-6 w-px shrink-0 self-center lg:mx-0 lg:h-px lg:w-8 xl:w-10">
      <span className="absolute inset-0 bg-line-strong" />
      {/* Travelling dot: top → bottom when stacked, left → right in a row */}
      <span
        className={`absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(37,99,235,0.18)] transition-[left,top,opacity] ease-in-out ${
          arrived ? "left-1/2 top-full lg:left-full lg:top-1/2" : "left-1/2 top-0 lg:left-0 lg:top-1/2"
        } ${moving ? "opacity-100 duration-700" : "opacity-0 duration-300"}`}
      />
    </li>
  );
}

/** Flow strip under the hero: five step cards; a blue dot walks from card to card. */
export default function Flow() {
  const { ref, step } = useSequence<HTMLOListElement>(STEPS, { finalStep: PAUSE });
  const lit = step % 2 === 1 && step < PAUSE ? (step - 1) / 2 : -1; // highlighted card
  const moving = step % 2 === 0 && step > 0 && step < PAUSE ? (step - 2) / 2 : -1; // connector with the dot

  return (
    <section id="flow" aria-label={flow.ariaLabel} className="scroll-mt-16 border-t border-line px-5 py-14 sm:px-8 sm:py-16">
      <Reveal className="mx-auto max-w-[420px] lg:max-w-[1100px]">
        <ol ref={ref} className="flex flex-col lg:flex-row lg:items-stretch">
          {flow.steps.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 && <Connector moving={moving === i - 1} arrived={step > 0 && step < PAUSE && step >= 2 * i} />}
              <li
                className={`flex min-w-0 flex-1 flex-col items-start rounded-card border bg-surface p-4 transition-[border-color,box-shadow] duration-300 ${
                  lit === i ? "border-accent/60 shadow-[0_0_0_3px_rgba(37,99,235,0.12)]" : "border-transparent"
                }`}
              >
                <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${lit === i ? "text-accent" : "text-ink-muted"}`}>
                  {s.label}
                </p>
                <div className="mt-3">
                  {s.chipTone === "approved" ? (
                    <StatusChip variant="approved" label={s.chip} />
                  ) : (
                    <p className="rounded-input border border-line bg-bg px-2.5 py-1.5 font-mono text-[12px] leading-snug text-ink">{s.chip}</p>
                  )}
                </div>
              </li>
            </Fragment>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
