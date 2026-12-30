import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import PageError from "./PageError";

const meta = preview.meta({
  title: "Components/PageError",
  component: PageError,
  tags: ["autodocs"],
  args: { onRetry: fn() },
});

/** The title takes focus, so screen readers announce it. */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveFocus();
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
});
