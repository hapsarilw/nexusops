import type { Meta, StoryObj } from "@storybook/react";
import { MetricCard } from "./metric-card.component";

const meta = {
  title: "UI/MetricCard",
  component: MetricCard,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    format: {
      control: "radio",
      options: ["number", "hours", "percent", "currency"],
    },
    isLoading: { control: "boolean" },
  },
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NumberUp: Story = {
  args: {
    label: "Active vendors",
    value: 4250,
    previousValue: 4180,
    format: "number",
    sparklineData: [4100, 4150, 4180, 4200, 4220, 4250],
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};

export const HoursDownIsGood: Story = {
  args: {
    label: "Avg onboarding",
    value: 47.5,
    previousValue: 52.3,
    format: "hours",
    sparklineData: [55, 53, 52, 50, 48, 47.5],
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};

export const Percent: Story = {
  args: {
    label: "SLA compliance",
    value: 96.4,
    previousValue: 95.8,
    format: "percent",
    sparklineData: [95, 95.5, 95.8, 96.1, 96.4],
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};

export const Currency: Story = {
  args: {
    label: "MRR",
    value: 184_200,
    previousValue: 172_500,
    format: "currency",
    sparklineData: [170_000, 172_500, 175_300, 180_100, 184_200],
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};

export const Down: Story = {
  args: {
    label: "Total shipments",
    value: 4520,
    previousValue: 4830,
    format: "number",
    sparklineData: [4830, 4720, 4610, 4580, 4520],
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};

export const Loading: Story = {
  args: {
    label: "Loading…",
    value: 0,
    previousValue: 0,
    format: "number",
    sparklineData: [],
    isLoading: true,
  },
  render: (args) => (
    <div className="w-[280px]">
      <MetricCard {...args} />
    </div>
  ),
};
