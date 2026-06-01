import { cn } from "@/lib/utils";

interface SoldBarProps {
  sold: number;
  capacity: number;
}

export function SoldBar({ sold, capacity }: SoldBarProps) {
  const pct =
    capacity > 0 ? Math.min(100, Math.round((sold / capacity) * 100)) : 0;
  const isAlmostFull = pct >= 85;
  const isFull = pct >= 100;

  return (
    <div className="flex flex-col gap-1.5 min-w-35">
      <span className="text-[13px] font-semibold tabular-nums text-neutral-800">
        {sold.toLocaleString()}{" "}
        <span className="text-neutral-400 font-normal">
          / {capacity.toLocaleString()}
        </span>
      </span>
      <div className="h-0.75 w-full rounded-full bg-neutral-100 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            isFull
              ? "bg-[oklch(0.52_0.22_27)]"
              : isAlmostFull
                ? "bg-[oklch(0.52_0.22_27)]"
                : "bg-neutral-800",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
