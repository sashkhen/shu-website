import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./NavLinks.module.css";

export type NavLinksRootProps = ComponentPropsWithoutRef<"nav">;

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
