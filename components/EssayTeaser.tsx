import { essayTeaser } from "@/content/site";
import { ArrowRightIcon } from "./icons";
import Reveal from "./Reveal";

/** Short teaser of the /why-agentic-trading essay, under the hero. */
export default function EssayTeaser() {
  return (
    <section aria-labelledby="essay-teaser-title" className="px-5 pt-20 sm:px-8 lg:pt-32">
      <Reveal className="mx-auto max-w-[720px] text-center">
        <h2 id="essay-teaser-title" className="text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-[54px]">
          {essayTeaser.title}
        </h2>
        <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-[1.6] text-ink-secondary [text-wrap:balance] sm:text-[19px]">{essayTeaser.text}</p>
        <a
          href={essayTeaser.linkHref}
          className="group mt-6 inline-flex items-center gap-1.5 rounded-md text-base font-medium text-accent transition-colors hover:text-accent-hover sm:text-lg"
        >
          {essayTeaser.linkLabel}
          <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  );
}
