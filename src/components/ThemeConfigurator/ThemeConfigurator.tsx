"use client";

import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage } from "react-intl";

import { setTheme, useTheme } from "@/user-preferences/theme/client";

import { Switch } from "../Switch";
import styles from "./ThemeConfigurator.module.css";

type BaseProps = ComponentPropsWithoutRef<"div">;

type ThemeConfiguratorProps = BaseProps & {};

/** The theme is only known once hydrated, the switches settle into place then. */
const ThemeConfigurator: React.FC<ThemeConfiguratorProps> = ({
  className,
  ...props
}) => {
  const { mode, variant } = useTheme();

  return (
    <div className={clsx(styles.root, className)} data-theme-control {...props}>
      <label className={styles.field}>
        <FormattedMessage id="themeConfig.mode" />
        <Switch
          checked={mode === "dark"}
          onCheckedChange={(checked) =>
            setTheme({ mode: checked ? "dark" : "light" })
          }
        />
      </label>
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
