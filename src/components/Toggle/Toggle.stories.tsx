import { fn } from "storybook/test";
import preview from "#.storybook/preview";

import Toggle from "./Toggle";

const meta = preview.meta({
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: { "aria-label": "Dark mode", onChange: fn() },
});

export const Off = meta.story({});

export const On = meta.story({
  args: { defaultChecked: true },
});

/** Wrapped in a label, the text names the switch and toggles it on click. */
export const WithLabel = meta.story({
  args: { "aria-label": undefined },
  render: (args) => (
    <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      Dark mode
      <Toggle {...args} />
    </label>
  ),
});
