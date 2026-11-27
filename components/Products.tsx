"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { products } from "@/content/site";
import Badge from "./Badge";
import ImagePanel from "./ImagePanel";
import PlanCard from "./PlanCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import StatusChip from "./StatusChip";
import { cardBox, eyebrow, h3, lead, section } from "./ui";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

/** Small voice waveform (decorative). */
function Waveform() {
  const bars = [6, 12, 18, 10, 16, 8, 14, 20, 11, 7, 15, 9];
  return (
    <span aria-hidden="true" className="flex h-5 items-center gap-[3px]">
      {bars.map((h, i) => (
        <span key={i} className="w-[2.5px] rounded-full bg-white/80" style={{ height: h }} />
      ))}
    </span>
  );
}

/** Agent: voice message → agent reply → plan card. The badge changes Awaiting → Approved once on scroll. */
function AgentVisual() {
  const v = products.agent.visual;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotionSafe();
  const [approved, setApproved] = useState(true); // finished state by default

  useEffect(() => {
    if (reduce !== false || !inView) return;
    const t1 = setTimeout(() => setApproved(false), 0);
    const t2 = setTimeout(() => setApproved(true), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView, reduce]);

  return (
    <div ref={ref} aria-hidden="true" className={`${cardBox} w-full max-w-[460px] p-5 sm:p-6`}>
      <div className="ml-auto w-fit max-w-[90%] rounded-[16px_16px_4px_16px] bg-ink px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
          <Waveform />
        </div>
        <p className="mt-1.5 text-sm leading-snug">{v.voicePrompt}</p>
      </div>
      <p className="mr-auto mt-3 w-fit max-w-[90%] rounded-[16px_16px_16px_4px] border border-line bg-surface-sunken px-3.5 py-2.5 text-sm leading-snug text-ink">
        {v.agentReply}
      </p>
      <div className="mt-3">
        <PlanCard
          title={v.planTitle}
          rows={v.plan}
          footer={
            <span key={approved ? "a" : "w"} className="motion-safe:animate-[fadein_400ms_ease-out]">
              {approved ? <StatusChip variant="approved" label={v.approved} /> : <StatusChip variant="awaiting" label={v.awaiting} />}
            </span>
          }
        />
      </div>
    </div>
  );
}

/** Controls: list of plans with badges, and a "Pause all agents" switch. */
function ControlsVisual() {
  const v = products.controls.visual;
  return (
    <div aria-hidden="true" className={`${cardBox} w-full max-w-[460px] p-5 sm:p-6`}>
      <p className="text-xs font-medium text-ink-muted">{v.title}</p>
      <ul className="mt-2 divide-y divide-line">
        {v.plans.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-3 py-3">
            <span className="min-w-0 text-[15px] text-ink">
              <span className="font-medium">{p.name}</span>
              {p.amount && <span className="text-ink-muted"> · {p.amount}</span>}
            </span>
            <Badge tone={p.tone} label={p.status} />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between rounded-input border border-line bg-surface-sunken px-4 py-3">
        <span className="text-[15px] font-medium text-ink">{v.pauseAll}</span>
        <span className="relative h-6 w-10 rounded-pill bg-line-strong">
          <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_2px_rgba(14,26,20,0.2)]" />
        </span>
      </div>
    </div>
  );
}

/** Audit: log table in mono with timestamps. */
function AuditVisual() {
  const v = products.audit.visual;
  return (
    <div aria-hidden="true" className={`${cardBox} w-full max-w-[520px] p-5 sm:p-6`}>
      <p className="text-xs font-medium text-ink-muted">{v.title}</p>
      <ol className="mt-2 divide-y divide-line font-mono text-[12.5px] leading-snug">
        {v.rows.map((r, i) => (
          <li key={i} className="grid grid-cols-[76px_minmax(0,1fr)] gap-x-3 py-2.5 sm:grid-cols-[84px_120px_minmax(0,1fr)]">
            <span className="text-ink-muted">{r.time}</span>
            <span className="font-medium text-ink">{r.event}</span>
            <span className="col-start-2 text-ink-secondary sm:col-start-auto">{r.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const rows = [
  { ...products.agent, Visual: AgentVisual },
  { ...products.controls, Visual: ControlsVisual },
  { ...products.audit, Visual: AuditVisual },
];

export default function Products() {
  return (
    <section aria-labelledby="products-title" className={section}>
      <SectionHeader id="products-title" eyebrow={products.eyebrow} title={products.title} text={products.text} />
      <div className="mx-auto mt-14 flex max-w-[1200px] flex-col gap-16 px-5 sm:px-8 lg:mt-20 lg:gap-24">
        {rows.map(({ id, name, headline, text, Visual }, i) => (
          <article key={id} id={id} aria-labelledby={`${id}-title`} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <p className={eyebrow}>{name}</p>
              <h3 id={`${id}-title`} className={`mt-4 ${h3}`}>
                {headline}
              </h3>
              <p className={`mt-5 max-w-[48ch] ${lead}`}>{text}</p>
            </Reveal>
            <ImagePanel className="flex min-h-[380px] items-center justify-center p-5 sm:p-10">
              <Visual />
            </ImagePanel>
          </article>
        ))}
      </div>
    </section>
  );
}
