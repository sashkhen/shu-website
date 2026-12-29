import { Radio as BaseRadio } from "@base-ui/react/radio";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "./RadioGroup.module.css";

export type RadioGroupItemProps<Value> = BaseRadio.Root.Props<Value> & {
  /** A string only: `clsx` ignores the function Base UI also accepts. */
  className?: string;
  /** With text, shown instead of it on phones. Without, shown at every width. */
  icon?: ReactNode;
};

/**
 * One option of a `RadioGroup`: text, an icon, or nothing (a dot). An option
 * without text needs an `aria-label`.
 */
const RadioGroupItem = <Value,>({
  className,
  icon,
  children,
  ...props
}: RadioGroupItemProps<Value>) => {
  return (
    <BaseRadio.Root className={clsx(styles.radio, className)} {...props}>
      {icon && children ? (
        <>
          <span className={styles.icon}>{icon}</span>
          <span className={styles.label}>{children}</span>
        </>
      ) : (
        (icon ?? children)
      )}
    </BaseRadio.Root>
  );
};

export default RadioGroupItem;
