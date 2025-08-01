import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/jest";
import { screen, userEvent } from "@storybook/testing-library";

import { Button } from "./Button";

// Meta configuration for the Button component
const meta: Meta<typeof Button> = {
  title: "Controls/Button",
  component: Button,
  args: {
    children: "Button",
    onClick: () => {}, // Ensure onClick is defined so it can be tested
  },
};

export default meta;

// Story type
type Story = StoryObj<typeof Button>;

export const PrimaryButton: Story = {
  args: {
    color: "primary",
  },
  play: async ({ args }) => {
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(args.onClick).toHaveBeenCalled();
  },
};

export const SecondaryButton: Story = {
  ...PrimaryButton,
  args: {
    color: "secondary",
  },
};

export const WarningButton: Story = {
  ...PrimaryButton,
  args: {
    color: "warning",
  },
};

export const DangerButton: Story = {
  ...PrimaryButton,
  args: {
    color: "danger",
  },
};
