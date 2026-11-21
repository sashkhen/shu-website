import clsx from "clsx";
import type React from "react";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Pill.module.scss";

type BaseProps = ComponentPropsWithoutRef<"div">;

export type PillProps = BaseProps & {
  variant?: "solid" | "outline";
};

const Pill: React.FC<PillProps> = ({
  variant = "outline",
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={clsx(styles.root, className)}
      data-variant={variant}
      {...props}
    >
      {children}
    </div>
  );
};

export default Pill;
