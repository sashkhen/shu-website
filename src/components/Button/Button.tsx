import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Button.module.css";

type BaseProps = ComponentPropsWithoutRef<"button">;

export type ButtonProps = BaseProps & {
  size?: "small" | "medium" | "large";
  shape?: "round" | "circle";
  raised?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  size = "medium",
  shape = "round",
  raised = false,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(styles.root, className)}
      data-size={size}
      data-shape={shape}
      data-raised={raised || undefined}
      {...props}
    />
  );
};

export default Button;
