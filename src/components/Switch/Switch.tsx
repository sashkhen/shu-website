import { Switch as BaseSwitch } from "@base-ui/react/switch";
import clsx from "clsx";

import styles from "./Switch.module.css";

type BaseProps = Omit<BaseSwitch.Root.Props, "className">;

export type SwitchProps = BaseProps & {
  className?: string;
};

/**
 * A switch, built on Base UI's `Switch`. Wrap it in a `<label>` to name it,
 * or give it an `aria-label`.
 */
const Switch: React.FC<SwitchProps> = ({ className, ...props }) => {
  return (
    <BaseSwitch.Root className={clsx(styles.root, className)} {...props}>
      <BaseSwitch.Thumb className={styles.thumb} />
    </BaseSwitch.Root>
  );
};

export default Switch;
