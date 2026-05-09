'use client';

import { cn } from "@/lib/utils";
import { CheckIcon } from "./components/stepper.icons";
import type { StepperProps } from "./stepper.interface";

export function Stepper({
  steps,
  currentStep,
  onStepClick,
  completedSteps,
}: StepperProps) {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-start gap-0">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(index);
          const isActive = index === currentStep;
          const isClickable = onStepClick != null;
          const isLast = index === steps.length - 1;
          const connectorFilled =
            completedSteps.includes(index) || currentStep > index;

          return (
            <li
              key={index}
              className={cn("flex items-start", !isLast && "flex-1")}
            >
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => isClickable && onStepClick?.(index)}
                  disabled={!isClickable}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${index + 1}: ${step.label}${
                    isCompleted
                      ? " (completed)"
                      : isActive
                        ? " (current)"
                        : ""
                  }`}
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    "transition-none",
                    isCompleted && "bg-emerald-500 text-white",
                    isActive &&
                      "bg-emerald-500/10 text-emerald-600 ring-2 ring-emerald-500 ring-offset-2 ring-offset-white animate-pulse-glow",
                    !isCompleted &&
                      !isActive &&
                      "bg-slate-100 text-slate-400 ring-1 ring-slate-200",
                    isClickable
                      ? "cursor-pointer hover:ring-emerald-500/50"
                      : "cursor-default",
                  )}
                >
                  {isCompleted ? (
                    <span key="completed" className="animate-bounce-in">
                      <CheckIcon />
                    </span>
                  ) : (
                    <span key="pending">{index + 1}</span>
                  )}
                </button>

                <div className="mt-2 text-center">
                  <p
                    className={cn(
                      "text-xs font-medium leading-tight",
                      isCompleted && "text-emerald-600",
                      isActive && "text-slate-900",
                      !isCompleted && !isActive && "text-slate-400",
                    )}
                  >
                    {step.label}
                  </p>
                  {step.description && (
                    <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>

              {!isLast && (
                <div className="relative mx-2 mt-4 h-px flex-1 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={cn(
                      "absolute inset-y-0 left-0 rounded-full bg-emerald-500",
                      "transition-[width] duration-500 ease-out",
                      connectorFilled ? "w-full" : "w-0",
                    )}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

Stepper.displayName = "Stepper";
