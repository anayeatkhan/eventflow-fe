"use client";

import { cn } from "@/lib/utils";

const STEPS = [
  { num: "01", label: "About your org" },
  { num: "02", label: "Events you run" },
  { num: "03", label: "Fit & references" },
  { num: "04", label: "Review & submit" },
] as const;

type Props = {
  currentStep: number; // 0-indexed
};

export default function ProgressIndicator({ currentStep }: Props) {
  return (
    <div className="flex flex-col w-full">
      {/* Continuous bar container */}
      <div className="flex w-full h-[2px] bg-neutral-200 mb-4">
        {STEPS.map((step, i) => {
          const isActive = i === currentStep;
          const isPast = i < currentStep;
          return (
            <div
              key={`bar-${step.num}`}
              className={cn(
                "h-full flex-1 transition-colors duration-300",
                isActive
                  ? "bg-amber-500"
                  : isPast
                    ? "bg-neutral-900"
                    : "bg-transparent",
              )}
            />
          );
        })}
      </div>

      {/* Text labels */}
      <div className="flex w-full">
        {STEPS.map((step, i) => {
          const isActive = i === currentStep;
          const isPast = i < currentStep;
          return (
            <div key={`text-${step.num}`} className="flex flex-1 flex-col pr-4 last:pr-0">
              <span
                className={cn(
                  "text-[10px] tracking-widest font-bold uppercase mb-1 transition-colors duration-200",
                  isActive
                    ? "text-amber-500"
                    : isPast
                      ? "text-neutral-900"
                      : "text-neutral-400",
                )}
              >
                Step {step.num}
              </span>
              <span
                className={cn(
                  "text-[13px] font-semibold transition-colors duration-200",
                  isActive || isPast
                    ? "text-neutral-900"
                    : "text-neutral-400",
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
