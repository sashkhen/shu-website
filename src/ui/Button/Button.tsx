import { Button as BaseButton } from "@base-ui/react/button";
import clsx from "clsx";

import styles from "./Button.module.css";

export type ButtonProps = BaseButton.Props & {
  /** A string only: `clsx` ignores the function Base UI also accepts. */
  className?: string;
  size?: "small" | "medium" | "large";
};

/**
 * Text, or a single icon with an `aria-label`, which makes it a circle. Extra
 * words for screen readers on a text button go in `sr-only` text instead.
 */
const Button: React.FC<ButtonProps> = ({
  size = "medium",
  className,
  ...props
}) => {
  return (
    <BaseButton
      className={clsx(styles.root, className)}
      data-size={size}
      {...props}
    />
  );
};

export default Button;
