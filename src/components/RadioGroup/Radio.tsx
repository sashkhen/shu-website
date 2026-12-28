import { Radio as BaseRadio } from "@base-ui/react/radio";
import clsx from "clsx";
import type { ReactNode } from "react";

import styles from "./RadioGroup.module.css";

export type RadioProps<Value> = BaseRadio.Root.Props<Value> & {
  /** With text, shown instead of it on phones. Without, shown at every width. */
  icon?: ReactNode;
};

/**
 * One option of a `RadioGroup`: text, an icon, or nothing (a dot). An option
 * without text needs an `aria-label`.
 */
const Radio = <Value,>({
  className,
  icon,
  children,
  ...props
}: RadioProps<Value>) => {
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

export default Radio;
