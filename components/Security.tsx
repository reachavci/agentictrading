"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { security } from "@/content/site";
import ImagePanel from "./ImagePanel";
import SectionHeader from "./SectionHeader";
import SecurityVisualStage from "./SecurityVisuals";
import { ArrowRightIcon } from "./icons";
import { arrowLink, section } from "./ui";
import { useReducedMotionSafe } from "./useReducedMotionSafe";
import { useTabs } from "./useTabs";

const items = security.items;

/**
 * Feature list. Desktop: items on the left (vertical tabs), one large visual on the right that
 * follows the selected item; it moves on every 5 seconds until the visitor interacts (not with
 * reduced motion, and paused while off-screen). Mobile: an accordion with the visual under the open item.
 */
export default function Security() {
  const reduce = useReducedMotionSafe();
  const { index, setIndex, onKeyDown, tabRef } = useTabs(items.length, { vertical: true });
  const [touched, setTouched] = useState(false);
  const [openMobile, setOpenMobile] = useState(0);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (touched || reduce !== false || !inView) return;
    const t = setTimeout(() => setIndex((index + 1) % items.length), security.autoAdvanceMs);
    return () => clearTimeout(t);
  }, [index, touched, reduce, inView, setIndex]);

  const item = items[index];
  const fade = reduce ? {} : { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.98 }, transition: { duration: 0.25 } };

  return (
    <section id="security" aria-labelledby="security-title" className={section}>
      <SectionHeader id="security-title" eyebrow={security.eyebrow} title={security.title} text={security.note} />

      <div ref={ref} className="mx-auto mt-12 max-w-[1200px] px-5 sm:px-8 lg:mt-16">
        {/* Desktop: list + large visual */}
        <div className="hidden gap-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <div role="tablist" aria-orientation="vertical" aria-label={security.eyebrow} className="flex flex-col" onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}>
              {items.map((it, i) => {
                const selected = i === index;
                return (
                  <button
                    key={it.title}
                    ref={tabRef(i)}
                    id={`${id}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setIndex(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={`relative border-l-2 py-4 pl-6 pr-2 text-left transition-colors ${selected ? "border-accent" : "border-line hover:border-ink-muted"}`}
                  >
                    <span className={`block text-[19px] font-semibold tracking-[-0.01em] ${selected ? "text-ink" : "text-ink-secondary"}`}>{it.title}</span>
                    {/* The description shows under the selected item (and is the tab's description) */}
                    <span aria-hidden={!selected} className={`grid transition-[grid-template-rows] duration-300 ${selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-1.5 text-base leading-[1.6] text-ink-secondary">{it.text}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <a href={security.linkHref} className={`${arrowLink} mt-8 text-base`}>
              {security.linkLabel}
              <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} className="lg:sticky lg:top-24 lg:self-start">
            <ImagePanel className="flex min-h-[520px] items-center justify-center p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={item.visual} {...fade} className="flex w-full justify-center">
                  <SecurityVisualStage visual={item.visual} delay={0} large />
                </motion.div>
              </AnimatePresence>
            </ImagePanel>
          </div>
        </div>

        {/* Mobile and tablet: accordion */}
        <ul className="border-t border-line lg:hidden">
          {items.map((it, i) => {
            const open = openMobile === i;
            return (
              <li key={it.title} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`${id}-acc-${i}`}
                    aria-expanded={open}
                    aria-controls={`${id}-accp-${i}`}
                    onClick={() => setOpenMobile(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-md py-5 text-left text-[18px] font-semibold tracking-[-0.01em] text-ink"
                  >
                    {it.title}
                    <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-ink-muted">
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 rounded bg-current" />
                      <span className={`absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 rounded bg-current motion-safe:transition-transform ${open ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div id={`${id}-accp-${i}`} role="region" aria-labelledby={`${id}-acc-${i}`} hidden={!open} className="pb-6">
                  <p className="text-base leading-[1.6] text-ink-secondary">{it.text}</p>
                  <ImagePanel className="mt-5 flex items-center justify-center p-5">
                    <SecurityVisualStage visual={it.visual} delay={0} large />
                  </ImagePanel>
                </div>
              </li>
            );
          })}
        </ul>
        <a href={security.linkHref} className={`${arrowLink} mt-8 text-base lg:hidden`}>
          {security.linkLabel}
          <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
