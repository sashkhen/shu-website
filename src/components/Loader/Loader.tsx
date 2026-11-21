import clsx from "clsx";
import type { DivProps } from "react-html-props";

import styles from "./Loader.module.scss";

type BaseProps = Omit<DivProps, "data-testid" | "ref">;

export type LoaderProps = BaseProps & {};

const Loader: React.FC<LoaderProps> = ({ className, ...props }) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <div className={styles.dots}>
        {Array.from(Array(3)).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed list of 3 identical dots
          <div key={i} className={styles.dot} />
        ))}
      </div>
    </div>
  );
};

export default Loader;
