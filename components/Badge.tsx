import type { BadgeTone } from "@/content/site";
import StatusChip from "./StatusChip";

/** Status badge from a content tone ("active" | "awaiting" | "blocked" | "paused"). */
export default function Badge({ tone, label, size }: { tone: BadgeTone; label: string; size?: "md" | "lg" }) {
  return <StatusChip variant={tone} label={label} size={size} />;
}
