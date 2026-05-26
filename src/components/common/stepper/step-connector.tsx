import { cn } from "@/lib/utils";

import { StepStatus } from "./types";

interface StepConnectorProps {
  status: StepStatus;
}

/**
 * The horizontal dashed/solid line between steps.
 * Uses a dashed border for upcoming, solid for completed/active.
 */
export function StepConnector({ status }: StepConnectorProps) {
  return (
    <div
      className={cn(
        "mx-2 mt-[18px] h-px flex-1 self-start transition-all duration-300",
        {
          "bg-amber-500": status === "completed",
          "bg-zinc-200 [background-image:repeating-linear-gradient(to_right,_#d4d4d8_0,_#d4d4d8_4px,_transparent_4px,_transparent_8px)]":
            status !== "completed",
        },
      )}
      aria-hidden="true"
    />
  );
}
