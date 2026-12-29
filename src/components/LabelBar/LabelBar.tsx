import clsx from "clsx";
import type { ComponentProps } from "react";

import styles from "./LabelBar.module.css";

export type LabelBarProps = ComponentProps<"span">;

const LabelBar: React.FC<LabelBarProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <span className={clsx(styles.root, className)} {...props}>
      <span className={styles.text}>{children}</span>
    </span>
  );
};

export default LabelBar;
