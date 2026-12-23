import { expect, fn } from "storybook/test";
import preview from "#.storybook/preview";

import Radio from "./Radio";
import RadioGroup from "./RadioGroup";

const AutoIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <circle
      cx="8"
      cy="8"
      r="6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor" />
  </svg>
);

const LightIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="3" fill="currentColor" />
    <path
      d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const DarkIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M14 9.5A6 6 0 0 1 6.5 2a6 6 0 1 0 7.5 7.5z" fill="currentColor" />
  </svg>
);

const MODES = [
  { value: "auto", label: "Auto", icon: <AutoIcon /> },
  { value: "light", label: "Light", icon: <LightIcon /> },
  { value: "dark", label: "Dark", icon: <DarkIcon /> },
];

const meta = preview.meta({
  title: "Components/RadioGroup",
  component: RadioGroup,
  subcomponents: { Radio },
  tags: ["autodocs"],
  args: { "aria-label": "Theme", defaultValue: "auto", onValueChange: fn() },
  render: (args) => (
    <RadioGroup {...args}>
      {MODES.map(({ value, label }) => (
        <Radio key={value} value={value}>
          {label}
        </Radio>
      ))}
    </RadioGroup>
  ),
});

/** The three-way theme switch: follow the OS, or pick a mode. */
export const ThemeMode = meta.story({});

/** Empty options draw dots, like Switch's thumb. `aria-label` names each. */
export const Dots = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      {MODES.map(({ value, label }) => (
        <Radio key={value} value={value} aria-label={label} />
      ))}
    </RadioGroup>
  ),
});

/** An icon draws a circle. `aria-label` names each, the icon is hidden. */
export const Icons = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      {MODES.map(({ value, label, icon }) => (
        <Radio key={value} value={value} aria-label={label}>
          {icon}
        </Radio>
      ))}
    </RadioGroup>
  ),
});

/** A disabled group dims as a whole, track included, like Switch. */
export const Disabled = meta.story({
  args: { disabled: true },
});

/** A single disabled option dims on its own. */
export const DisabledOption = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      {MODES.map(({ value, label }) => (
        <Radio key={value} value={value} disabled={value === "dark"}>
          {label}
        </Radio>
      ))}
    </RadioGroup>
  ),
});

/** A disabled dot dims too, so the free options stay visible. */
export const DisabledDot = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      {MODES.map(({ value, label }) => (
        <Radio
          key={value}
          value={value}
          aria-label={label}
          disabled={value === "dark"}
        />
      ))}
    </RadioGroup>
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
