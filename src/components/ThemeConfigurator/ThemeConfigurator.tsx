"use client";

import clsx from "clsx";
import { type ComponentPropsWithoutRef, useId } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useTheme } from "@/contexts/ThemeProvider";
import type { ThemeChoice } from "@/user-preferences/theme";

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

const ThemeConfigurator: React.FC<ThemeConfiguratorProps> = ({
  className,
  ...props
}) => {
  const intl = useIntl();
  const modeLabelId = useId();
  const { choice, variant, setChoice, setVariant } = useTheme();

  return (
    <div className={clsx(styles.root, className)} data-theme-control {...props}>
      <div className={styles.field}>
        <span id={modeLabelId}>
          <FormattedMessage id="themeConfig.mode" />
        </span>
        <RadioGroup
          aria-labelledby={modeLabelId}
          value={choice}
          onValueChange={setChoice}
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
            setVariant(checked ? "purple" : "plain")
          }
        />
      </label>
    </div>
  );
};

export default ThemeConfigurator;
