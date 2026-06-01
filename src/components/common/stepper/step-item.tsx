import { cn } from "@/lib/utils";

import { StepConnector } from "./step-connector";
import { StepIndicator } from "./step-indicator";
import { StepItemProps } from "./types";

export function StepItem({
  step,
  stepNumber,
  status,
  isLast,
  onClick,
  isClickable,
}: StepItemProps) {
  const Tag = isClickable ? "button" : "div";

  return (
    <li className="contents">
      <Tag
        {...(isClickable
          ? {
              onClick,
              type: "button" as const,
              "aria-label": `Go to step ${stepNumber}: ${step.label}`,
            }
          : {})}
        className={cn(
          "group flex flex-col items-center gap-1.5 outline-none",
          isClickable &&
            "cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500",
        )}
      >
        <StepIndicator stepNumber={stepNumber} status={status} />

        <div className="hidden flex-col items-center gap-0.5 sm:flex">
          <span
            className={cn(
              "text-xs font-semibold leading-none transition-colors",
              {
                "text-zinc-900": status === "active",
                "text-zinc-500": status === "completed",
                "text-zinc-400": status === "upcoming",
              },
            )}
          >
            {step.label}
          </span>
          {step.description && (
            <span
              className={cn("text-[11px] leading-none transition-colors", {
                "text-zinc-500": status === "active" || status === "completed",
                "text-zinc-400": status === "upcoming",
              })}
            >
              {step.description}
            </span>
          )}
        </div>
      </Tag>

      {!isLast && <StepConnector status={status} />}
    </li>
  );
}
