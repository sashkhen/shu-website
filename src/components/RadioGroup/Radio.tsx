import { Radio as BaseRadio } from "@base-ui/react/radio";
import clsx from "clsx";

import styles from "./RadioGroup.module.css";

export type RadioProps<Value> = BaseRadio.Root.Props<Value>;

/**
 * One option of a `RadioGroup`. Its content picks its shape: text draws a
 * pill, nothing draws a small dot, an icon draws a circle. A dot or an icon
 * needs an `aria-label` to name it, which is also what draws it round.
 */
const Radio = <Value,>({ className, ...props }: RadioProps<Value>) => {
  return (
    <BaseRadio.Root className={clsx(styles.radio, className)} {...props} />
  );
};

export default Radio;
