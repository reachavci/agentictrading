"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ownership } from "@/content/site";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import StatusChip from "./StatusChip";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

const STEP_MS = [300, 1000, 1700, 2400]; // agent message, user message, plan card, "Approved ✓"
const FINAL = STEP_MS.length;

/**
 * Phone labelled "Your app": a short chat thread, then the plan card and its chip. Decorative.
 * Shows the finished thread by default (server render, print, reduced motion); when it scrolls into
 * view it replays once, one message at a time.
 */
function Phone() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotionSafe();
  const [step, setStep] = useState(FINAL);
  const v = ownership.visual;

  useEffect(() => {
    if (reduce !== false || !inView) return;
    // Restart from an empty thread, then show one message at a time
    const timers = [setTimeout(() => setStep(0), 0), ...STEP_MS.map((ms, i) => setTimeout(() => setStep(i + 1), ms))];
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce]);

  const on = (n: number) => reduce === true || step >= n;

  const fade = (show: boolean) => `motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out ${show ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`;

  return (
    <div ref={ref} aria-hidden="true" className="flex flex-col items-center">
      <div className="w-full max-w-[300px] rounded-[40px] border border-line-strong bg-surface p-3 shadow-[0_30px_60px_-30px_rgba(14,26,20,0.3)]">
        <div className="flex h-[372px] flex-col overflow-hidden rounded-[30px] bg-surface-sunken">
          {/* App bar */}
          <div className="flex items-center justify-center border-b border-line bg-surface px-4 py-3">
            <span className="text-sm font-semibold tracking-[-0.01em] text-ink">{v.appLabel}</span>
          </div>
          {/* Conversation, anchored to the bottom */}
          <div className="flex flex-1 flex-col justify-end gap-3 p-4">
            <p className={`mr-auto max-w-[85%] rounded-[16px_16px_16px_4px] border border-line bg-surface px-3.5 py-2.5 text-[13px] leading-snug text-ink ${fade(on(1))}`}>
              {v.agentMessage}
            </p>
            <p className={`ml-auto max-w-[85%] rounded-[16px_16px_4px_16px] bg-ink px-3.5 py-2.5 text-[13px] leading-snug text-white ${fade(on(2))}`}>
              {v.prompt}
            </p>
            <div className={`rounded-input border border-line bg-surface p-3.5 ${fade(on(3))}`}>
              <p className="text-[11px] font-medium text-ink-muted">{v.planLabel}</p>
              <p className="mt-1 font-mono text-[12px] text-ink">{v.plan}</p>
              <div className={`mt-3 ${fade(on(4))}`}>
                <StatusChip variant="approved" label={v.approved} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-[13px] text-ink-muted">{v.caption}</p>
    </div>
  );
}

export default function Ownership() {
  return (
    <section id="ownership" aria-labelledby="ownership-title" className="scroll-mt-16 py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal className="min-w-0">
          <h2 id="ownership-title" className="text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-[54px]">
            {ownership.title}
          </h2>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-ink-secondary [text-wrap:pretty] sm:text-[19px]">{ownership.text}</p>
          <p className="mt-5 text-[17px] font-medium text-ink [text-wrap:pretty] sm:text-[19px]">{ownership.closing}</p>
        </Reveal>
        <ImagePanel className="min-w-0 px-5 py-10 sm:px-10 sm:py-12">
          <Phone />
        </ImagePanel>
      </div>
    </section>
  );
}
