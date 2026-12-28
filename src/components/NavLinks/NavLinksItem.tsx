import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import { Link, type LinkProps } from "../Link";
import styles from "./NavLinks.module.css";

export type NavLinksItemProps = ComponentPropsWithoutRef<"li"> &
  Pick<LinkProps, "href" | "arrow" | "target">;

const NavLinksItem: React.FC<NavLinksItemProps> = ({
  href,
  arrow,
  target,
  className,
  children,
  ...props
}) => {
  return (
    <li className={clsx(styles.item, className)} {...props}>
      <Link href={href} arrow={arrow} target={target}>
        {children}
      </Link>
    </li>
  );
};

export default NavLinksItem;
