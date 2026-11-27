"use client";

import { useId, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { solutions, type SolutionItem } from "@/content/site";
import Badge from "./Badge";
import { CountUp } from "./CountUp";
import ImagePanel from "./ImagePanel";
import PlanCard from "./PlanCard";
import SectionHeader from "./SectionHeader";
import { ArrowRightIcon } from "./icons";
import { arrowLink, cardBox, h3, lead, section } from "./ui";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useTabs } from "./useTabs";

/** Mini visual: the user's message, then the plan card with its status badge (decorative). */
function Visual({ item }: { item: SolutionItem }) {
  const v = item.visual;
  return (
    <div aria-hidden="true" className={`${cardBox} w-full max-w-[440px] p-5 sm:p-6`}>
      <p className="ml-auto w-fit max-w-[90%] rounded-[16px_16px_4px_16px] bg-ink px-3.5 py-2.5 text-sm leading-snug text-white">{v.prompt}</p>
      <div className="mt-4">
        <PlanCard title={solutions.planTitle} rows={v.plan} footer={<Badge tone={v.tone} label={v.status} />} />
      </div>
    </div>
  );
}

export default function Solutions() {
  const reduce = useReducedMotionSafe();
  const { index, setIndex, onKeyDown, tabRef } = useTabs(solutions.items.length);
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { once: true, amount: 0.3 });
  const item = solutions.items[index];
  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="solutions" aria-labelledby="solutions-title" className={section}>
      <SectionHeader id="solutions-title" eyebrow={solutions.eyebrow} title={solutions.title} text={solutions.text} />

      <div className="mx-auto mt-12 max-w-[1200px] sm:px-8">
        {/* Tabs: pills that scroll sideways on small screens */}
        <div role="tablist" aria-label={solutions.eyebrow} className="flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:px-0">
          {solutions.items.map((s, i) => (
            <button
              key={s.label}
              ref={tabRef(i)}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls={`${id}-panel`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 whitespace-nowrap rounded-pill border px-4 py-2 text-[15px] font-medium transition-colors ${
                i === index ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink hover:border-ink-muted"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div
          ref={panelRef}
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          className="mx-5 mt-6 grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card sm:mx-0 lg:grid-cols-2"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={item.label} {...fade} className="flex flex-col p-6 sm:p-10 lg:p-12">
              <h3 className={h3}>{item.headline}</h3>
              <p className="mt-8 text-[56px] font-semibold leading-none tracking-[-0.03em] text-accent sm:text-[72px]">
                <CountUp value={item.number.value} text={String(item.number.value)} start={inView} reduce={reduce === true} />
                {item.number.suffix}
              </p>
              <p className="mt-3 text-base font-medium text-ink">{item.number.label}</p>
              <p className={`mt-6 ${lead}`}>{item.text}</p>
              <a href={item.href} className={`${arrowLink} mt-8 text-base lg:mt-auto lg:pt-8`}>
                {solutions.linkLabel}
                <span className="sr-only"> {item.label}</span>
                <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </AnimatePresence>
          <ImagePanel className="m-3 flex min-h-[340px] items-center justify-center rounded-[20px] p-5 sm:p-10 lg:m-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={item.label} {...fade} className="flex w-full justify-center">
                <Visual item={item} />
              </motion.div>
            </AnimatePresence>
          </ImagePanel>
        </div>
      </div>
    </section>
  );
}
