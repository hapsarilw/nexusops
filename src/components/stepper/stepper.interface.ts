// ── Component props ───────────────────────────────────────────────────────────

export interface StepperStep {
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  currentStep: number;
  onStepClick?: (step: number) => void;
  completedSteps: number[];
}
