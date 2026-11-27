/** Shared class names so every button and card looks identical. */
// Solid primary green in every state; `print-color-adjust: exact` keeps the background when printed.
export const primaryButton =
  "inline-flex items-center justify-center rounded-pill bg-accent font-medium text-white shadow-[0_1px_2px_rgba(14,26,20,0.08)] transition-colors [-webkit-print-color-adjust:exact] [print-color-adjust:exact] visited:text-white hover:bg-accent-hover hover:text-white focus-visible:text-white active:bg-accent-hover";

/** Soft secondary button: tint background, green text. */
export const softButton =
  "inline-flex items-center justify-center gap-1.5 rounded-pill bg-accent-soft font-medium text-accent transition-colors hover:bg-accent-soft-hover hover:text-accent-hover";

/** Text link with an arrow (e.g. "Learn more →"). */
export const arrowLink =
  "group inline-flex items-center gap-1.5 rounded-md font-medium text-accent transition-colors hover:text-accent-hover";

/** White card: 1px warm border, 16px radius, very soft shadow. */
export const cardBox = "rounded-card border border-line bg-surface shadow-card";

/** Section spacing (about 128px desktop, 80px mobile) and the shared content width. */
export const section = "scroll-mt-16 py-20 lg:py-32";
export const container = "mx-auto max-w-[1200px] px-5 sm:px-8";

/** Eyebrow, headline and intro sizes. */
export const eyebrow = "font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent";
export const h2 = "text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[54px]";
export const h3 = "text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[32px]";
export const lead = "text-[17px] leading-[1.6] text-ink-secondary sm:text-[18px]";

/** Card system used by Volume. */
export const card = {
  grid: "mx-auto mt-12 max-w-[1200px] px-5 sm:px-8",
  item: "flex flex-col rounded-card border border-line bg-surface p-6 shadow-card",
  label: "text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-accent [text-wrap:balance] lg:text-[34px]",
  chip: "mt-5 rounded-input border border-line bg-bg px-3.5 py-2.5 font-mono text-[13px] leading-relaxed text-ink",
  text: "mt-4 text-base leading-[1.6] text-ink-secondary",
  section: "scroll-mt-16 py-20 lg:py-32",
};
