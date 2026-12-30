import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import ThemeToggle from "./ThemeToggle";

const meta = preview.meta({
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
});

/** Changes the theme of the page and saves it in a cookie. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("radiogroup", { name: "Theme" })
    ).toBeVisible();
    await expect(canvas.getAllByRole("radio")).toHaveLength(3);
  },
});
