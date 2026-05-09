import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Stepper } from "./stepper.component";

const STEPS = [
  { label: "Company", description: "Legal info" },
  { label: "Contact", description: "Primary user" },
  { label: "Documents", description: "Compliance" },
  { label: "Lanes", description: "Shipping" },
  { label: "Review", description: "Submit" },
];

const meta = {
  title: "UI/Stepper",
  component: Stepper,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReadOnly: Story = {
  args: {
    steps: STEPS,
    currentStep: 2,
    completedSteps: [0, 1],
  },
  render: (args) => (
    <div className="w-[640px]">
      <Stepper {...args} />
    </div>
  ),
};

export const FirstStep: Story = {
  args: { steps: STEPS, currentStep: 0, completedSteps: [] },
  render: (args) => (
    <div className="w-[640px]">
      <Stepper {...args} />
    </div>
  ),
};

export const AllCompleted: Story = {
  args: {
    steps: STEPS,
    currentStep: 4,
    completedSteps: [0, 1, 2, 3, 4],
  },
  render: (args) => (
    <div className="w-[640px]">
      <Stepper {...args} />
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [step, setStep] = useState(2);
    const completed = Array.from({ length: step }, (_, i) => i);
    return (
      <div className="w-[640px] space-y-4">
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
    );
  },
};
