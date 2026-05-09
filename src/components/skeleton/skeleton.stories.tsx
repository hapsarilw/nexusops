import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "./skeleton.component";

const meta = {
  title: "UI/Skeleton",
  component: Skeleton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["text", "circle", "rect", "card"],
    },
    lines: { control: { type: "number", min: 1, max: 8, step: 1 } },
    width: { control: "text" },
    height: { control: "text" },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rect: Story = {
  args: { variant: "rect", width: 320, height: 80 },
};

export const TextSingle: Story = {
  args: { variant: "text", lines: 1, width: 240 },
};

export const TextParagraph: Story = {
  args: { variant: "text", lines: 4 },
  render: (args) => (
    <div className="w-[360px]">
      <Skeleton {...args} />
    </div>
  ),
};

export const Circle: Story = {
  args: { variant: "circle", width: 56 },
};

export const CardComposite: Story = {
  args: { variant: "card" },
  render: (args) => (
    <div className="w-[360px]">
      <Skeleton {...args} />
    </div>
  ),
};
