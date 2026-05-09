import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./card.component";

const meta = {
  title: "UI/Card",
  component: Card,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "radio", options: ["glass", "solid"] },
    padding: { control: "radio", options: ["none", "sm", "md", "lg"] },
    title: { control: "text" },
    subtitle: { control: "text" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Vendor onboarding",
    subtitle: "5 steps to compliance",
    children: (
      <p className="text-sm text-slate-600">
        Form content goes here. The card adapts padding to its variant scale.
      </p>
    ),
  },
  render: (args) => (
    <div className="w-[360px]">
      <Card {...args} />
    </div>
  ),
};

export const Solid: Story = {
  args: {
    variant: "solid",
    title: "Solid card",
    subtitle: "No backdrop blur",
    children: <p className="text-sm">Body content.</p>,
  },
  render: (args) => (
    <div className="w-[360px]">
      <Card {...args} />
    </div>
  ),
};

export const WithFooter: Story = {
  args: {
    title: "Confirmation",
    children: (
      <p className="text-sm text-slate-600">
        Are you sure you want to continue?
      </p>
    ),
    footer: (
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="rounded-md border border-slate-200 px-3 py-1.5 text-sm"
        >
          Cancel
        </button>
        <button
          type="button"
          className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm text-white"
        >
          Confirm
        </button>
      </div>
    ),
  },
  render: (args) => (
    <div className="w-[360px]">
      <Card {...args} />
    </div>
  ),
};

export const HeaderAction: Story = {
  args: {
    title: "Live activity",
    headerAction: (
      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
        ● Live
      </span>
    ),
    children: (
      <p className="text-sm text-slate-600">3 events in the last 5 minutes.</p>
    ),
  },
  render: (args) => (
    <div className="w-[360px]">
      <Card {...args} />
    </div>
  ),
};

export const NoPadding: Story = {
  args: {
    padding: "none",
    children: (
      <div className="bg-slate-100 p-6 text-sm">
        Edge-to-edge content (consumer controls inner spacing).
      </div>
    ),
  },
  render: (args) => (
    <div className="w-[360px]">
      <Card {...args} />
    </div>
  ),
};
