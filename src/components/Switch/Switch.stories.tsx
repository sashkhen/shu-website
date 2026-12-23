import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import Switch from "./Switch";

const meta = preview.meta({
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: { "aria-label": "Dark mode", onCheckedChange: fn() },
});

export const Off = meta.story({});

export const On = meta.story({
  args: { defaultChecked: true },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

/** Wrapped in a label, the text names the switch and toggles it on click. */
export const WithLabel = meta.story({
  args: { "aria-label": undefined },
  render: (args) => (
    <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      Dark mode
      <Switch {...args} />
    </label>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Dark mode" });
    await userEvent.click(canvas.getByText("Dark mode"));

    await expect(control).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(
      true,
      expect.anything()
    );
  },
});
