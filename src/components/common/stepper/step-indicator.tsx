import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import { StepStatus } from "./types";

interface StepIndicatorProps {
  stepNumber: number;
  status: StepStatus;
}

export function StepIndicator({ stepNumber, status }: StepIndicatorProps) {
  return (
    <div
      className={cn(
        "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-all duration-200",
        {
          // completed
          "border-amber-500 bg-amber-500 text-white": status === "completed",
          // active
          "border-amber-500 bg-white text-amber-600 shadow-[0_0_0_3px_rgba(245,158,11,0.15)]":
            status === "active",
          // upcoming
          "border-zinc-300 bg-white text-zinc-400": status === "upcoming",
        },
      )}
      aria-hidden="true"
    >
      {status === "completed" ? (
        <Check className="h-4 w-4 stroke-[2.5]" />
      ) : (
        <span className="tabular-nums">
          {String(stepNumber).padStart(2, "0")}
        </span>
      )}
    </div>
  );
}
