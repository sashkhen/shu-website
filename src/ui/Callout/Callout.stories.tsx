import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import { Link } from "../Link";
import Callout from "./Callout";

const meta = preview.meta({
  title: "UI/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    "aria-label": "Announcement",
    children: "The memory game is out.",
    onClose: fn(),
  },
});

/** The callout doesn't hide itself: `onClose` does. */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Close" }));
    await expect(args.onClose).toHaveBeenCalledOnce();
  },
});

/** Without `onClose` there's no close button. */
export const WithLink = meta.story({
  args: {
    onClose: undefined,
    children: (
      <>
        The memory game is out.{" "}
        <Link href="/" arrow="right">
          Play it
        </Link>
      </>
    ),
  },
});
