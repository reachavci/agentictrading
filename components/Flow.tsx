"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { flow, type FlowRow } from "@/content/site";
import ImagePanel from "./ImagePanel";
import SectionHeader from "./SectionHeader";
import StatusChip from "./StatusChip";
import { ShieldCheckIcon } from "./icons";

/** Thin line between two boxes with a dot travelling along it (vertical when stacked, horizontal in a row).
 * The dot sits still in the middle with reduced motion, and pauses while the diagram is off-screen. */
function Connector({ delay, running }: { delay: string; running: boolean }) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-10 w-px lg:mx-0 lg:h-px lg:w-full">
      <span className="absolute inset-0 bg-line-strong" />
      <span
        className={`absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(15,81,50,0.18)] motion-safe:animate-travel-y lg:motion-safe:animate-travel-x ${delay} ${
          running ? "" : "[animation-play-state:paused]"
        }`}
      />
    </div>
  );
}

function Rows({ rows, large = false }: { rows: FlowRow[]; large?: boolean }) {
  return (
    <ul className="mt-4 divide-y divide-line">
      {rows.map((row) => (
        <li key={row.label} className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 ${large ? "py-3" : "py-2.5"}`}>
          <span className={`font-medium text-ink ${large ? "text-[15px]" : "text-sm"}`}>{row.label}</span>
          {row.status &&
            (row.tone === "approved" ? (
              <StatusChip variant="approved" label={row.status} />
            ) : (
              <span className="whitespace-nowrap rounded-pill bg-status-paused-bg px-2.5 py-1 text-xs font-medium leading-none text-status-paused-fg">
                {row.status}
              </span>
            ))}
        </li>
      ))}
    </ul>
  );
}

const box = "rounded-card border border-line bg-surface shadow-[0_1px_2px_rgba(14,26,20,0.05),0_16px_40px_-20px_rgba(14,26,20,0.22)]";
const boxLabel = "font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted";

/** "How it works": your app → ZINK → your systems, inside an ImagePanel. */
export default function Flow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });

  return (
    <section id="flow" aria-labelledby="flow-title" className="scroll-mt-16 py-20 lg:py-32">
      <SectionHeader id="flow-title" eyebrow={flow.eyebrow} title={flow.title} text={flow.text} />

      <div className="mx-auto mt-12 max-w-[1200px] px-5 sm:px-8">
        <ImagePanel className="px-5 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div
            ref={ref}
            className="mx-auto flex max-w-[420px] flex-col lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1.2fr)_48px_minmax(0,1fr)] lg:items-center"
          >
            {/* Your app */}
            <div className={`${box} p-5`}>
              <h3 className={boxLabel}>{flow.app.label}</h3>
              <p className="mt-4 ml-auto w-fit max-w-full rounded-[16px_16px_4px_16px] bg-ink px-3.5 py-2.5 text-sm leading-snug text-white">{flow.app.prompt}</p>
            </div>

            <Connector delay="" running={inView} />

            {/* ZINK */}
            <div className={`rounded-card border border-accent/40 bg-surface p-6 shadow-[0_0_0_4px_rgba(15,81,50,0.08),0_24px_48px_-24px_rgba(15,81,50,0.35)] lg:py-7`}>
              <h3 className="flex items-center gap-2 text-[17px] font-semibold tracking-[-0.02em] text-ink">
                <ShieldCheckIcon className="h-5 w-5 text-accent" />
                {flow.layer.label}
              </h3>
              <Rows rows={flow.layer.rows} large />
            </div>

            <Connector delay="[animation-delay:1.6s]" running={inView} />

            {/* Your systems */}
            <div className={`${box} p-5`}>
              <h3 className={boxLabel}>{flow.systems.label}</h3>
              <Rows rows={flow.systems.rows} />
            </div>
          </div>
        </ImagePanel>
      </div>
    </section>
  );
}
