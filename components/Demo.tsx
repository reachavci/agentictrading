import { closing, demo } from "@/content/site";
import DemoForm from "./DemoForm";
import Reveal from "./Reveal";

export default function Demo() {
  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-16 pb-20 pt-4 lg:pb-32">
      {/* Closing line */}
      <Reveal className="mx-auto max-w-[1000px] px-5 pb-20 text-center sm:px-8 lg:pb-28">
        <p className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink [text-wrap:balance] sm:text-[60px] lg:text-[72px]">{closing.line}</p>
      </Reveal>
      <Reveal className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,600px)] xl:gap-16">
        <div>
          <h2 id="demo-title" className="text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[54px]">
            {demo.title}
          </h2>
          <p className="mt-5 max-w-[38ch] text-[17px] leading-[1.6] text-ink-secondary sm:text-[18px]">{demo.text}</p>
        </div>
        <DemoForm />
      </Reveal>
    </section>
  );
}
