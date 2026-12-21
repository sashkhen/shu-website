"use client";

import { useIntl } from "react-intl";

import { setTheme, useTheme } from "@/user-preferences/theme/client";

import { Button, type ButtonProps } from "../Button";

export type ThemeVariantButtonProps = ButtonProps & {};

const ThemeVariantButton: React.FC<ThemeVariantButtonProps> = (props) => {
  const intl = useIntl();
  const label = intl.formatMessage({ id: "themeConfig.variant" });
  const { variant } = useTheme();

  return (
    <Button
      size="medium"
      shape="circle"
      aria-label={label}
      title={label}
      aria-pressed={variant ? variant === "purple" : undefined}
      pending={!variant}
      onClick={() =>
        setTheme({ variant: variant === "purple" ? "plain" : "purple" })
      }
      data-theme-control
      {...props}
    >
      {variant === "purple" ? "🙊" : "🙈"}
    </Button>
  );
};

export default ThemeVariantButton;
