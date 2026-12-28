import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import { NavLinks } from ".";

const meta = preview.meta({
  title: "Components/NavLinks",
  component: NavLinks.Root,
  subcomponents: { "NavLinks.Item": NavLinks.Item },
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { "aria-label": "Main" },
});

/** Spreads over the full width on phones, without the CV. */
export const Main = meta.story({
  render: (args) => (
    <NavLinks.Root {...args}>
      <NavLinks.Item href="/#game">Game</NavLinks.Item>
      <NavLinks.Item href="/#work">Work</NavLinks.Item>
      <NavLinks.Item href="/#about">About</NavLinks.Item>
      <NavLinks.Item href="/#contact">Contact</NavLinks.Item>
      <NavLinks.Item
        href="https://example.com/cv.pdf"
        arrow="up-right"
        target="_blank"
        data-hide-on="phone"
      >
        CV
      </NavLinks.Item>
    </NavLinks.Root>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("navigation", { name: "Main" })
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Work" })).toHaveAttribute(
      "href",
      "/#work"
    );
  },
});

/** With the arcade, five links still fit on one row on a small phone. */
export const WithArcade = meta.story({
  render: (args) => (
    <NavLinks.Root {...args}>
      <NavLinks.Item href="/#game">Game</NavLinks.Item>
      <NavLinks.Item href="/#work">Work</NavLinks.Item>
      <NavLinks.Item href="/#arcade">Arcade</NavLinks.Item>
      <NavLinks.Item href="/#about">About</NavLinks.Item>
      <NavLinks.Item href="/#contact">Contact</NavLinks.Item>
      <NavLinks.Item
        href="https://example.com/cv.pdf"
        arrow="up-right"
        target="_blank"
        data-hide-on="phone"
      >
        CV
      </NavLinks.Item>
    </NavLinks.Root>
  ),
});
