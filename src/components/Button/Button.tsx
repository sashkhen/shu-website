import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Button.module.css";

type BaseProps = ComponentPropsWithoutRef<"button">;

export type ButtonProps = BaseProps & {
  size?: "small" | "medium" | "large";
  shape?: "round" | "circle";
  raised?: boolean;
  /**
   * Not ready to be shown yet, e.g. its value isn't known or it isn't needed:
   * hidden and inert, keeping its space, and fades in and out.
   */
  pending?: boolean;
};

const Button: React.FC<ButtonProps> = ({
  size = "medium",
  shape = "round",
  raised = false,
  pending = false,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(styles.root, className)}
      data-size={size}
      data-shape={shape}
      data-raised={raised || undefined}
      data-pending={pending || undefined}
      {...props}
    />
  );
};

export default Button;
