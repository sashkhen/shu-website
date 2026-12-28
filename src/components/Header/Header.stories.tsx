import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import Header from "./Header";

const meta = preview.meta({
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
});

/** On phones, scrolling down hides the nav and scrolling up brings it back. */
export const Default = meta.story({
  render: (args) => (
    <div style={{ height: "200vh" }}>
      <Header {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("banner")).toBeVisible();
    await expect(
      canvas.getByRole("navigation", { name: "Main" })
    ).toBeVisible();
  },
});
