"use client";

import type { ReactNode } from "react";
import { useIntl } from "react-intl";

import { useTheme } from "@/contexts/ThemeProvider";
import AutoIcon from "@/icons/AutoIcon";
import MoonIcon from "@/icons/MoonIcon";
import SunIcon from "@/icons/SunIcon";
import { RadioGroup } from "@/ui/RadioGroup";
import type { ThemeChoice } from "@/user-preferences/theme";

/** No `value` or `defaultValue`: the value is always the current theme. */
export type ThemeToggleProps = Omit<
  RadioGroup.RootProps<ThemeChoice>,
  "value" | "defaultValue" | "children"
>;

const OPTIONS: { value: ThemeChoice; labelId: string; icon: ReactNode }[] = [
  { value: "system", labelId: "themeToggle.system", icon: <AutoIcon /> },
  {
    value: "light",
    labelId: "themeToggle.light",
    icon: <SunIcon fill="currentColor" />,
  },
  {
    value: "dark",
    labelId: "themeToggle.dark",
    icon: <MoonIcon fill="currentColor" />,
  },
];

const ThemeToggle: React.FC<ThemeToggleProps> = ({
  onValueChange,
  ...props
}) => {
  const intl = useIntl();
  const { choice, setChoice } = useTheme();

  return (
    <RadioGroup.Root
      aria-label={intl.formatMessage({ id: "themeToggle.label" })}
      value={choice}
      onValueChange={(next, details) => {
        setChoice(next);
        onValueChange?.(next, details);
      }}
      data-theme-control
      {...props}
    >
      {OPTIONS.map(({ value, labelId, icon }) => {
        const label = intl.formatMessage({ id: labelId });

        return (
          <RadioGroup.Item
            key={value}
            value={value}
            aria-label={label}
            title={label}
          >
            {icon}
          </RadioGroup.Item>
        );
      })}
    </RadioGroup.Root>
  );
};

export default ThemeToggle;
