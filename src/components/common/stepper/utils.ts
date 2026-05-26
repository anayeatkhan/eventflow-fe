import { StepStatus } from "./types";

export function getStepStatus(
  stepIndex: number,
  currentStep: number,
): StepStatus {
  if (stepIndex < currentStep) return "completed";
  if (stepIndex === currentStep) return "active";
  return "upcoming";
}

export function isStepClickable(
  stepIndex: number,
  currentStep: number,
  allowStepClick: "all" | "completed" | "none",
): boolean {
  if (allowStepClick === "none") return false;
  if (allowStepClick === "all") return true;
  if (allowStepClick === "completed") return stepIndex < currentStep;
  return false;
}
