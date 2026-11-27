import { security } from "@/content/site";
import StatusChip from "./StatusChip";
import { ArrowRightIcon } from "./icons";
import SecurityVisualStage from "./SecurityVisuals";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Security() {
  const { featured } = security;
  return (
    <section id="security" aria-labelledby="security-title" className="scroll-mt-16 border-t border-line py-16 sm:py-20">
      <SectionHeader id="security-title" eyebrow={security.eyebrow} title={security.title} subtitle={security.intro} text={security.note} />

      <div className="mx-auto mt-10 max-w-[1200px] px-5 sm:px-8">
        {/* Featured card: a withdrawal request is blocked */}
        <Reveal delay={0.08}>
          <div className="grid items-center gap-8 rounded-card border border-accent/25 bg-bg p-6 shadow-[0_0_0_5px_rgba(37,99,235,0.06),0_24px_48px_-28px_rgba(37,99,235,0.35)] sm:p-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink [text-wrap:balance] sm:text-[30px]">{featured.title}</h3>
              <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-ink-secondary">{featured.text}</p>
            </div>
            {/* Visual (decorative): the chat line, then the red chip */}
            <div aria-hidden="true" className="flex flex-col items-end gap-3 rounded-panel bg-surface p-5 sm:p-6">
              <p className="max-w-[88%] rounded-[16px_16px_4px_16px] bg-ink px-4 py-3 text-[15px] leading-relaxed text-white">{featured.prompt}</p>
              <StatusChip variant="blocked" label={featured.blocked} size="lg" />
            </div>
          </div>
        </Reveal>

        {/* Security cards */}
        <Reveal delay={0.12}>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {security.items.map((item, i) => (
              <li key={item.title} className="rounded-card bg-surface p-6">
                <SecurityVisualStage visual={item.visual} delay={i * 300} />
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <a
          href={security.linkHref}
          className="group mt-8 inline-flex items-center gap-1.5 rounded-md text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
        >
          {security.linkLabel}
          <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
