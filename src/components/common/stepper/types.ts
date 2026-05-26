export type StepStatus = "completed" | "active" | "upcoming";

export interface Step {
  id: string | number;
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  allowStepClick?: "all" | "completed" | "none";
  className?: string;
}

export interface StepItemProps {
  step: Step;
  stepNumber: number;
  status: StepStatus;
  isLast: boolean;
  onClick?: () => void;
  isClickable: boolean;
}
