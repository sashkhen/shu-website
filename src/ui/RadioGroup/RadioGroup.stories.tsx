import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import AutoIcon from "@/icons/AutoIcon";
import MoonIcon from "@/icons/MoonIcon";
import SunIcon from "@/icons/SunIcon";

import { RadioGroup } from ".";

const MODES = [
  { value: "auto", label: "Auto", icon: <AutoIcon /> },
  { value: "light", label: "Light", icon: <SunIcon fill="currentColor" /> },
  { value: "dark", label: "Dark", icon: <MoonIcon fill="currentColor" /> },
];

const meta = preview.meta({
  title: "UI/RadioGroup",
  component: RadioGroup.Root,
  subcomponents: { "RadioGroup.Item": RadioGroup.Item },
  tags: ["autodocs"],
  args: { "aria-label": "Theme", defaultValue: "auto", onValueChange: fn() },
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label }) => (
        <RadioGroup.Item key={value} value={value}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  ),
});

/** Text options. The group's `aria-label` names it. */
export const Labels = meta.story({});

export const Sizes = meta.story({
  render: (args) => (
    <div style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
      {(["small", "medium"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: "1rem" }}>
          <RadioGroup.Root {...args} size={size} aria-label={`Theme, ${size}`}>
            {MODES.map(({ value, label }) => (
              <RadioGroup.Item key={value} value={value}>
                {label}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
          <RadioGroup.Root
            {...args}
            size={size}
            aria-label={`Theme icons, ${size}`}
          >
            {MODES.map(({ value, label, icon }) => (
              <RadioGroup.Item
                key={value}
                value={value}
                aria-label={label}
                icon={icon}
              />
            ))}
          </RadioGroup.Root>
        </div>
      ))}
    </div>
  ),
});

/** Empty options draw dots. `aria-label` names each. */
export const Dots = meta.story({
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label }) => (
        <RadioGroup.Item key={value} value={value} aria-label={label} />
      ))}
    </RadioGroup.Root>
  ),
});

/** Icons on phones, words from 768px up. Screen readers always get the words. */
export const Responsive = meta.story({
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label, icon }) => (
        <RadioGroup.Item key={value} value={value} icon={icon}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Auto" })).toBeChecked();
  },
});

/** Icons at every width. `aria-label` names each, the icon is hidden. */
export const Icons = meta.story({
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label, icon }) => (
        <RadioGroup.Item
          key={value}
          value={value}
          aria-label={label}
          icon={icon}
        />
      ))}
    </RadioGroup.Root>
  ),
});

/** A disabled group dims as a whole. */
export const Disabled = meta.story({
  args: { disabled: true },
});

/** A single disabled option dims on its own. */
export const DisabledOption = meta.story({
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label }) => (
        <RadioGroup.Item key={value} value={value} disabled={value === "dark"}>
          {label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  ),
});

/** A disabled dot dims too, so the free options stay visible. */
export const DisabledDot = meta.story({
  render: (args) => (
    <RadioGroup.Root {...args}>
      {MODES.map(({ value, label }) => (
        <RadioGroup.Item
          key={value}
          value={value}
          aria-label={label}
          disabled={value === "dark"}
        />
      ))}
    </RadioGroup.Root>
  ),
});

/**
 * Picking an option unpicks the others. Arrow keys pick too, but only for
 * real key presses: Base UI marks arrow keydowns before moving focus, which
 * the simulated keyboard here skips, so this test sticks to clicks.
 */
export const Picking = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const auto = canvas.getByRole("radio", { name: "Auto" });
    const dark = canvas.getByRole("radio", { name: "Dark" });
    await expect(auto).toBeChecked();

    await userEvent.click(dark);
    await expect(dark).toBeChecked();
    await expect(auto).not.toBeChecked();
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      "dark",
      expect.anything()
    );
  },
});
