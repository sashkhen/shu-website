"use client";

import { useIntl } from "react-intl";

import { setTheme, useTheme } from "@/user-preferences/theme/client";

import { Button, type ButtonProps } from "../Button";

export type ThemeModeButtonProps = ButtonProps & {};

const ThemeModeButton: React.FC<ThemeModeButtonProps> = (props) => {
  const intl = useIntl();
  const label = intl.formatMessage({ id: "themeConfig.mode" });
  const { mode } = useTheme();

  return (
    <Button
      size="medium"
      shape="circle"
      aria-label={label}
      title={label}
      aria-pressed={mode ? mode === "dark" : undefined}
      pending={!mode}
      onClick={() => setTheme({ choice: mode === "dark" ? "light" : "dark" })}
      data-theme-control
      {...props}
    >
      {mode === "dark" ? "🌖" : "🌘"}
    </Button>
  );
};

export default ThemeModeButton;
