import Reveal from "./Reveal";
import { eyebrow as eyebrowClass, h2, lead } from "./ui";

type Props = { id: string; eyebrow?: string; title: string; text?: string; subtitle?: string; center?: boolean };

/**
 * Eyebrow + H2 with an optional line under it (`text`, or `subtitle` for the same slot).
 * `center` centres everything (used by headings that stand alone).
 */
export default function SectionHeader({ id, eyebrow, title, text, subtitle, center = false }: Props) {
  const line = text ?? subtitle;
  return (
    <Reveal className={`mx-auto max-w-[1200px] px-5 sm:px-8 ${center ? "text-center" : ""}`}>
      <div className={center ? "mx-auto max-w-[820px]" : "max-w-[820px]"}>
        {eyebrow && <p className={`mb-4 ${eyebrowClass}`}>{eyebrow}</p>}
        <h2 id={id} className={h2}>
          {title}
        </h2>
        {line && <p className={`mt-5 max-w-[60ch] ${center ? "mx-auto" : ""} ${lead} [text-wrap:pretty]`}>{line}</p>}
      </div>
    </Reveal>
  );
}
