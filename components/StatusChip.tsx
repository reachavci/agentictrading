import { statusLabels, type AgentStatus } from "@/content/site";

export type ChipVariant = AgentStatus | "approved";

const styles: Record<ChipVariant, { chip: string; dot: string }> = {
  active: { chip: "bg-status-active-bg text-status-active-fg", dot: "bg-status-active-fg" },
  approved: { chip: "bg-status-active-bg text-status-active-fg", dot: "bg-status-active-fg" },
  awaiting: { chip: "bg-status-awaiting-bg text-status-awaiting-fg", dot: "bg-status-awaiting-fg" },
  paused: { chip: "bg-status-paused-bg text-status-paused-fg", dot: "bg-status-paused-fg" },
  blocked: { chip: "bg-status-blocked-bg text-status-blocked-fg", dot: "bg-status-blocked-fg" },
};

type Props = {
  variant: ChipVariant;
  /** Overrides the default label (e.g. "Approved ✓"). */
  label?: string;
  className?: string;
  /** "lg": slightly larger chip (hero chat card). */
  size?: "md" | "lg";
};

export default function StatusChip({ variant, label, className = "", size = "md" }: Props) {
  const text = label ?? (variant === "approved" ? "Approved" : statusLabels[variant]);
  const s = styles[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill font-medium leading-none ${size === "lg" ? "py-1.5 pl-2.5 pr-3 text-[13px]" : "py-1 pl-2 pr-2.5 text-xs"} ${s.chip} ${className}`}
    >
      {variant !== "approved" && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />}
      {text}
    </span>
  );
}
