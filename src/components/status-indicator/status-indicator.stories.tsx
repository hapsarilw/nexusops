import type { Meta, StoryObj } from "@storybook/react";
import { StatusIndicator } from "./status-indicator.component";

const meta = {
  title: "UI/StatusIndicator",
  component: StatusIndicator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    state: {
      control: "select",
      options: [
        "fresh",
        "stale",
        "fetching",
        "inactive",
        "error",
        "connected",
        "reconnecting",
        "disconnected",
      ],
    },
    size: { control: "radio", options: ["sm", "md"] },
    showLabel: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof StatusIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fresh: Story = { args: { state: "fresh" } };
export const Fetching: Story = { args: { state: "fetching" } };
export const Stale: Story = { args: { state: "stale" } };
export const Error: Story = { args: { state: "error" } };
export const Disconnected: Story = {
  args: { state: "disconnected", label: "Offline" },
};
export const DotOnly: Story = {
  args: { state: "connected", showLabel: false },
};
export const Small: Story = { args: { state: "error", size: "sm" } };

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <StatusIndicator state="fresh" />
      <StatusIndicator state="connected" />
      <StatusIndicator state="stale" />
      <StatusIndicator state="fetching" />
      <StatusIndicator state="reconnecting" />
      <StatusIndicator state="inactive" />
      <StatusIndicator state="error" />
      <StatusIndicator state="disconnected" />
    </div>
  ),
};
