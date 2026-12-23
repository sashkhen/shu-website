"use client";

import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import type { ThemeChoice } from "@/user-preferences/theme";
import { setTheme, useTheme } from "@/user-preferences/theme/client";

import { Radio, RadioGroup } from "../RadioGroup";
import { Switch } from "../Switch";
import styles from "./ThemeConfigurator.module.css";

type BaseProps = ComponentPropsWithoutRef<"div">;

type ThemeConfiguratorProps = BaseProps & {};

const MODES: { value: ThemeChoice; emoji: string; labelId: string }[] = [
  { value: "system", emoji: "⚙️", labelId: "themeConfig.mode.system" },
  { value: "light", emoji: "🌖", labelId: "themeConfig.mode.light" },
  { value: "dark", emoji: "🌘", labelId: "themeConfig.mode.dark" },
];

/** The theme is only known once hydrated, the switches settle into place then. */
const ThemeConfigurator: React.FC<ThemeConfiguratorProps> = ({
  className,
  ...props
}) => {
  const intl = useIntl();
  const { choice, variant } = useTheme();

  return (
    <div className={clsx(styles.root, className)} data-theme-control {...props}>
      <div className={styles.field}>
        <span id="theme-mode-label">
          <FormattedMessage id="themeConfig.mode" />
        </span>
        <RadioGroup
          aria-labelledby="theme-mode-label"
          value={choice ?? "system"}
          onValueChange={(value: ThemeChoice) => setTheme({ choice: value })}
        >
          {MODES.map(({ value, emoji, labelId }) => (
            <Radio
              key={value}
              value={value}
              aria-label={intl.formatMessage({ id: labelId })}
            >
              {emoji}
            </Radio>
          ))}
        </RadioGroup>
      </div>
      <label className={styles.field}>
        <FormattedMessage id="themeConfig.variant" />
        <Switch
          checked={variant === "purple"}
          onCheckedChange={(checked) =>
            setTheme({ variant: checked ? "purple" : "plain" })
          }
        />
      </label>
    </div>
  );
};

export default ThemeConfigurator;
