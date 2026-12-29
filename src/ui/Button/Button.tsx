import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";

import styles from "./Button.module.css";

export type ButtonProps = BaseButton.Props & {
  /** A string only: `clsx` ignores the function Base UI also accepts. */
  className?: string;
  size?: "small" | "medium" | "large";
  shape?: "rounded" | "circle";
};

const Button: React.FC<ButtonProps> = ({
  size = "medium",
  shape = "rounded",
  className,
  ...props
}) => {
  return (
    <BaseButton
      className={clsx(styles.root, className)}
      data-size={size}
      data-shape={shape}
      {...props}
    />
  );
};

export default Button;
