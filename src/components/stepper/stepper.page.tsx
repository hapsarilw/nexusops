'use client';

import { useState } from "react";
import { Stepper } from "./stepper.component";

const STEPS = [
  { label: "Company", description: "Legal info" },
  { label: "Contact", description: "Primary user" },
  { label: "Documents", description: "Compliance" },
  { label: "Lanes", description: "Shipping" },
  { label: "Review", description: "Submit" },
];

export default function StepperPage() {
  const [step, setStep] = useState(2);
  const completed = Array.from({ length: step }, (_, i) => i);

  return (
    <div className="min-h-screen bg-slate-50 p-10 space-y-10">
      <h1 className="text-lg font-semibold text-slate-800">Stepper</h1>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Read-only — step 2 active</p>
        <div className="max-w-2xl">
          <Stepper steps={STEPS} currentStep={2} completedSteps={[0, 1]} />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">First step</p>
        <div className="max-w-2xl">
          <Stepper steps={STEPS} currentStep={0} completedSteps={[]} />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">All completed</p>
        <div className="max-w-2xl">
          <Stepper steps={STEPS} currentStep={4} completedSteps={[0, 1, 2, 3, 4]} />
        </div>
      </section>

      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400">Interactive — click to jump back</p>
        <div className="max-w-2xl space-y-4">
          <Stepper
            steps={STEPS}
            currentStep={step}
            completedSteps={completed}
            onStepClick={(s) => s < step && setStep(s)}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="rounded border border-slate-200 px-3 py-1 text-sm"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="rounded bg-emerald-600 px-3 py-1 text-sm text-white"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
