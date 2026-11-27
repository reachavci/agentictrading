type Props = { children: React.ReactNode; className?: string; delay?: number };

/**
 * Wrapper for section content. Content is always visible (server render, screenshots, print,
 * reduced motion): the redesign doesn't hide text until it scrolls into view.
 * `delay` is kept so existing callers don't need to change.
 */
export default function Reveal({ children, className }: Props) {
  return <div className={className}>{children}</div>;
}
