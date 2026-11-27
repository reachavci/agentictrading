import type { PlanRow } from "@/content/site";

type Props = {
  title: string;
  rows: PlanRow[];
  /** Rendered under the rows (the status chip). */
  footer?: React.ReactNode;
  /** Optional wrapper for each row, so the animated version can fade rows in. */
  renderRow?: (row: PlanRow, index: number, content: React.ReactNode) => React.ReactNode;
  /** "lg": roomier version used in the hero chat card. */
  size?: "md" | "lg";
};

export default function PlanCard({ title, rows, footer, renderRow, size = "md" }: Props) {
  const lg = size === "lg";
  return (
    <div className={`rounded-input border border-line bg-surface-sunken ${lg ? "p-5" : "p-4"}`}>
      <p className="mb-3 text-xs font-medium text-ink-muted">{title}</p>
      <dl className="divide-y divide-line">
        {rows.map((row, i) => {
          const content = (
            <div className={`flex items-baseline justify-between gap-4 ${lg ? "py-2.5" : "py-2"}`}>
              <dt className="shrink-0 text-[13px] text-ink-muted">{row.label}</dt>
              <dd className={`text-right font-medium tabular-nums text-ink ${lg ? "text-[15px]" : "text-sm"}`}>{row.value}</dd>
            </div>
          );
          return renderRow ? renderRow(row, i, content) : <div key={row.label}>{content}</div>;
        })}
      </dl>
      <div className={`flex items-center ${lg ? "mt-3 min-h-8" : "mt-2 min-h-6"}`}>{footer}</div>
    </div>
  );
}
