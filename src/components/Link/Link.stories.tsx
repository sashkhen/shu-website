import { expect } from "storybook/test";
import preview from "#.storybook/preview";

import Link from "./Link";

const meta = preview.meta({
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  args: { href: "/#work", children: "Work" },
});

/** A section of the same page: no arrow. */
export const SamePage = meta.story({});

/** Another page of this site. */
export const SameSite = meta.story({
  args: {
    href: "/work/how-this-site-is-built",
    children: "Read how it's built",
    arrow: "right",
  },
});

/** Leaves the site, in a new tab. Screen readers hear about the tab. */
export const External = meta.story({
  args: {
    href: "https://github.com",
    children: "GitHub",
    arrow: "up-right",
    target: "_blank",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "GitHub (opens in new tab)" })
    ).toBeVisible();
  },
});

/** Inside a paragraph it takes the size of the text around it. */
export const Inline = meta.story({
  render: () => (
    <p style={{ maxWidth: "20rem", lineHeight: 1.6 }}>
      The theme switch never flashes, even with JavaScript off.{" "}
      <Link href="/work/how-this-site-is-built" arrow="right">
        Read how it's built
      </Link>{" "}
      or see the code on{" "}
      <Link href="https://github.com" arrow="up-right" target="_blank">
        GitHub
      </Link>
      .
    </p>
  ),
});
