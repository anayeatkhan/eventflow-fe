"use client";

import { cn } from "@/lib/utils";

import { StepItem } from "./step-item";
import { StepperProps } from "./types";
import { getStepStatus, isStepClickable } from "./utils";

/**
 * Stepper — a multi-step progress indicator.
 *
 * @example
 * const EVENT_STEPS: Step[] = [
 *   { id: "type",    label: "Type",    description: "Event type" },
 *   { id: "details", label: "Details", description: "Core details" },
 *   { id: "config",  label: "Config",  description: "Type setup" },
 *   { id: "tickets", label: "Tickets", description: "Pricing" },
 *   { id: "page",    label: "Page",    description: "Personalize" },
 *   { id: "publish", label: "Publish", description: "Review" },
 * ];
 *
 * <Stepper
 *   steps={EVENT_STEPS}
 *   currentStep={0}
 *   onStepClick={(i) => setCurrentStep(i)}
 *   allowStepClick="completed"
 * />
 */
export function Stepper({
  steps,
  currentStep,
  onStepClick,
  allowStepClick = "none",
  className,
}: StepperProps) {
  if (!steps.length) return null;

  return (
    <nav aria-label="Progress" className={cn("w-full px-4 py-3", className)}>
      <ol
        role="list"
        className="flex w-full items-start"
        /* Use CSS grid to evenly distribute steps + connectors */
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${steps.length * 2 - 1}, 1fr)`,
          alignItems: "start",
        }}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index, currentStep);
          const clickable = isStepClickable(index, currentStep, allowStepClick);

          return (
            <StepItem
              key={step.id}
              step={step}
              stepNumber={index + 1}
              status={status}
              isLast={index === steps.length - 1}
              isClickable={clickable && !!onStepClick}
              onClick={
                clickable && onStepClick ? () => onStepClick(index) : undefined
              }
            />
          );
        })}
      </ol>

      {/* Mobile: compact step counter */}
      <p className="mt-3 text-center text-xs text-zinc-400 sm:hidden">
        Step {currentStep + 1} of {steps.length}
        {steps[currentStep] && (
          <>
            {" "}
            —{" "}
            <span className="font-medium text-zinc-600">
              {steps[currentStep].label}
            </span>
          </>
        )}
      </p>
    </nav>
  );
}
