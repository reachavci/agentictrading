import { header, hero } from "@/content/site";
import ChatDemo from "./ChatDemo";
import ImagePanel from "./ImagePanel";
import Marquee from "./Marquee";
import RotatingVerb from "./RotatingVerb";
import { ArrowRightIcon } from "./icons";
import { arrowLink, eyebrow, lead, primaryButton } from "./ui";

export default function Hero() {
  return (
    <section className="relative pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-5 text-center sm:px-8">
        <p className={`${eyebrow} max-w-[46ch] leading-relaxed lg:max-w-none`}>{hero.eyebrow}</p>
        {/* Screen readers hear "Let your users trade, invest and hedge by chat and voice". */}
        <h1 className="mt-5 text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-[62px] lg:text-[72px] xl:text-[80px]">
          {hero.titleStart} <RotatingVerb verbs={hero.titleVerbs} readable={hero.verbsReadable} /> {hero.titleEnd}
        </h1>
        <p className={`mt-6 max-w-[56ch] ${lead} sm:text-[20px] [text-wrap:pretty]`}>{hero.sub}</p>
        <div className="mt-9 flex w-full flex-col items-center gap-5 sm:w-auto sm:flex-row sm:gap-8">
          <a href={header.ctaHref} className={`${primaryButton} h-12 w-full px-7 text-base sm:w-auto`}>
            {hero.ctaLabel}
          </a>
          <a href={hero.secondaryCtaHref} className={`${arrowLink} text-base`}>
            {hero.secondaryCtaLabel}
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Product: the interactive chat, with the Try chips, on an ImagePanel */}
      <div className="mx-auto mt-14 max-w-[1200px] px-5 sm:mt-16 sm:px-8">
        <ImagePanel className="px-3 py-6 sm:px-10 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-[784px]">
            <ChatDemo interactive />
          </div>
        </ImagePanel>
      </div>

      <div className="mx-auto mt-8 max-w-[1200px] sm:mt-10">
        <Marquee />
      </div>
    </section>
  );
}
