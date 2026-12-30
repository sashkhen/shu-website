import clsx from "clsx";
import type { ComponentProps } from "react";

import styles from "./NavLinks.module.css";

export type NavLinksRootProps = ComponentProps<"nav">;

const NavLinksRoot: React.FC<NavLinksRootProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <nav className={clsx(styles.root, className)} {...props}>
      <ul className={styles.list}>{children}</ul>
    </nav>
  );
};

export default NavLinksRoot;
