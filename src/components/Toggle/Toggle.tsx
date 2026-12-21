import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Toggle.module.css";

type BaseProps = Omit<ComponentPropsWithoutRef<"input">, "type">;

export type ToggleProps = BaseProps & {};

/**
 * A switch: a checkbox laid invisibly over the track.
 * Wrap it in a <label> to name it.
 */
const Toggle: React.FC<ToggleProps> = ({ className, ...props }) => {
  return (
    <span className={clsx(styles.root, className)}>
      {/* biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its checked state, aria-checked must not be added (ARIA in HTML) */}
      <input type="checkbox" role="switch" {...props} />
      <span className={styles.slider} aria-hidden="true" />
    </span>
  );
};

export default Toggle;
