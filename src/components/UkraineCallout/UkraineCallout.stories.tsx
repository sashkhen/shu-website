import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import UkraineCallout from "./UkraineCallout";

const meta = preview.meta({
  title: "Components/UkraineCallout",
  component: UkraineCallout,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
});

/** Reload the story to bring it back after closing. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Ukraine" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Close" })).toBeVisible();
  },
});
