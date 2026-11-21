import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./StickySection.module.scss";

type BaseProps = ComponentPropsWithoutRef<"div">;

type StickySectionProps = BaseProps & {
  stickyEl: React.ReactNode;
};

const StickySection: React.FC<StickySectionProps> = ({
  className,
  children,
  stickyEl,
  ...props
}) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <div className={clsx(styles.stickyEl)}>{stickyEl}</div>
      {children}
    </div>
  );
};

export default StickySection;
