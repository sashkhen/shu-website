"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";
import { useMemo, useRef } from "react";
import { FormattedMessage } from "react-intl";

import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import styles from "./Navigation.module.css";

type BaseProps = ComponentPropsWithoutRef<"div">;

export type NavigationProps = BaseProps & {};

const LINKS: Record<string, { id: string; pathname: string }> = {
  home: {
    id: "navLinks.home",
    pathname: "/",
  },
  about: {
    id: "navLinks.about",
    pathname: "/about",
  },
  contact: {
    id: "navLinks.contact",
    pathname: "/contact",
  },
};

const Navigation: React.FC<NavigationProps> = ({ className, ...props }) => {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const links = useMemo(() => Object.keys(LINKS).map((key) => LINKS[key]), []);

  useSlidingIndicator(listRef, "[data-active]");

  return (
    <div className={clsx(styles.root, className)} {...props}>
      <ul ref={listRef} className={styles.list}>
        {links.map((item) => {
          const isActive = pathname === item.pathname;

          return (
            <li
              key={item.id}
              className={styles.item}
              data-active={isActive || undefined}
            >
              <Link href={item.pathname}>
                <FormattedMessage id={item.id} />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Navigation;
