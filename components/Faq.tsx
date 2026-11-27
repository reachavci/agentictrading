"use client";

import { useId, useRef, useState } from "react";
import { faq as homeFaq, type FaqItem } from "@/content/site";
import Reveal from "./Reveal";
import { eyebrow as eyebrowClass, h2, section } from "./ui";
import { useTabs } from "./useTabs";

type FaqContent = { eyebrow: string; title: string; items?: FaqItem[]; tabs?: { label: string; items: FaqItem[] }[] };

/**
 * Accordion of questions. Only the first question is open on load; each opens and closes on its own.
 * Questions are real buttons (Enter/Space toggle); Up/Down/Home/End move between them.
 * Closed answers stay in the HTML (hidden from screen readers and keyboard via `inert`).
 */
function Accordion({ items, idPrefix }: { items: FaqItem[]; idPrefix: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = items.length - 1;
    const target = e.key === "ArrowDown" ? (i === last ? 0 : i + 1) : e.key === "ArrowUp" ? (i === 0 ? last : i - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (target === null) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  }

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <li key={item.q} className="border-b border-line">
            <h3>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={`${idPrefix}-q-${i}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-a-${i}`}
                onClick={() =>
                  setOpen((prev) => {
                    const next = new Set(prev);
                    if (next.has(i)) next.delete(i);
                    else next.add(i);
                    return next;
                  })
                }
                onKeyDown={(e) => onKeyDown(e, i)}
                className="flex w-full items-center justify-between gap-6 rounded-md py-6 text-left text-[19px] font-semibold tracking-[-0.01em] text-ink"
              >
                {item.q}
                <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-ink-muted">
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 rounded bg-current" />
                  <span className={`absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 rounded bg-current motion-safe:transition-transform motion-safe:duration-300 ${isOpen ? "scale-y-0" : "scale-y-100"}`} />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-a-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-q-${i}`}
              inert={!isOpen}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-6 text-[17px] leading-[1.6] text-ink-secondary">{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Pass `content` to show a different set of questions (defaults to the homepage FAQ).
 * Content with `tabs` shows a tab row (General / Security / Integration); content with `items` shows one list.
 * `layout="split"` puts the heading on the left and the questions on the right on desktop.
 */
export default function Faq({ content: faq = homeFaq, layout = "stacked" }: { content?: FaqContent; layout?: "stacked" | "split" }) {
  const split = layout === "split";
  const tabs = faq.tabs ?? [{ label: faq.title, items: faq.items ?? [] }];
  const { index, setIndex, onKeyDown, tabRef } = useTabs(tabs.length);
  const id = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className={section}>
      <Reveal className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${split ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16" : ""}`}>
        <div>
          <p className={`mb-4 ${eyebrowClass}`}>{faq.eyebrow}</p>
          <h2 id="faq-title" className={h2}>
            {faq.title}
          </h2>
        </div>
        <div className={split ? "" : "mt-10 max-w-[860px]"}>
          {tabs.length > 1 && (
            <div role="tablist" aria-label={faq.title} className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {tabs.map((t, i) => (
                <button
                  key={t.label}
                  ref={tabRef(i)}
                  id={`${id}-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={i === index}
                  aria-controls={`${id}-panel-${i}`}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => setIndex(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`shrink-0 rounded-pill border px-4 py-2 text-[15px] font-medium transition-colors ${
                    i === index ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink hover:border-ink-muted"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
          {/* Each tab keeps its own open/closed state */}
          {tabs.map((t, i) => (
            <div
              key={t.label}
              id={`${id}-panel-${i}`}
              role={tabs.length > 1 ? "tabpanel" : undefined}
              aria-labelledby={tabs.length > 1 ? `${id}-tab-${i}` : undefined}
              hidden={i !== index}
            >
              <Accordion items={t.items} idPrefix={`${id}-${i}`} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
