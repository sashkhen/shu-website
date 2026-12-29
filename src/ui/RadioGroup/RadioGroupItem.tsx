import { Radio as BaseRadio } from "@base-ui/react/radio";
import clsx from "clsx";

import styles from "./RadioGroup.module.css";

export type RadioGroupItemProps<Value> = BaseRadio.Root.Props<Value> & {
  /** A string only: `clsx` ignores the function Base UI also accepts. */
  className?: string;
};

/**
 * One option of a `RadioGroup`: text, an icon, or nothing (a dot). An icon or a
 * dot needs an `aria-label`, which makes it a circle.
 */
const RadioGroupItem = <Value,>({
  className,
  ...props
}: RadioGroupItemProps<Value>) => {
  return (
    <BaseRadio.Root className={clsx(styles.radio, className)} {...props} />
  );
};

export default RadioGroupItem;
