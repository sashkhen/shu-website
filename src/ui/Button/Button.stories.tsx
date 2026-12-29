import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import ArrowIcon from "@/icons/ArrowIcon";

import Button from "./Button";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Play again", onClick: fn() },
});

export const Text = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Play again" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

/** A single icon. `aria-label` names the button, the icon is hidden. */
export const Icon = meta.story({
  args: {
    shape: "circle",
    size: "large",
    "aria-label": "Back to top",
    children: <ArrowIcon direction="up" strokeWidth={1.75} />,
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
      {(["small", "medium", "large"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: "1rem" }}>
          <Button {...args} size={size}>
            {size}
          </Button>
          <Button
            {...args}
            size={size}
            shape="circle"
            aria-label={`Back to top, ${size}`}
          >
            <ArrowIcon direction="up" strokeWidth={1.75} />
          </Button>
        </div>
      ))}
    </div>
  ),
});

export const Disabled = meta.story({
  args: { disabled: true },
});
