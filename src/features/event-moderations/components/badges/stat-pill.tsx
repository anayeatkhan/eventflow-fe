import { cn } from "@/lib/utils";

export function StatPill({
  label,
  value,
  accent,
}: {
  label: string;
  value: number | string;
  accent?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-[2px] border bg-white px-3 py-2 shadow-sm",
        accent,
      )}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span className="text-sm font-bold text-foreground">{value}</span>
    </div>
  );
}
