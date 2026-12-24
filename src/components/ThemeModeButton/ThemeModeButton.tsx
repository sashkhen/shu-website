"use client";

import { useIntl } from "react-intl";

import { useTheme } from "@/contexts/ThemeProvider";

import { Button, type ButtonProps } from "../Button";
import styles from "./ThemeModeButton.module.css";

export type ThemeModeButtonProps = ButtonProps & {};

const ThemeModeButton: React.FC<ThemeModeButtonProps> = (props) => {
  const intl = useIntl();
  const label = intl.formatMessage({ id: "themeConfig.darkMode" });
  const { mode, setChoice } = useTheme();

  return (
    <Button
      size="medium"
      shape="circle"
      aria-label={label}
      title={label}
      aria-pressed={mode ? mode === "dark" : undefined}
      onClick={() => setChoice(mode === "dark" ? "light" : "dark")}
      data-theme-control
      {...props}
    >
      {/* CSS picks the icon: the mode isn't known before hydration when following the OS */}
      <span className={styles.light}>🌘</span>
      <span className={styles.dark}>🌖</span>
    </Button>
  );
};

export default ThemeModeButton;
