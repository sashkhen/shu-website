"use client";

import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import data from "@/constants/data.json";
import useScrollingDown from "@/hooks/useScrollingDown";
import { NavLinks } from "@/ui/NavLinks";

import { LogoLink } from "../LogoLink";
import { ThemeToggle } from "../ThemeToggle";
import styles from "./Header.module.css";

export type HeaderProps = ComponentPropsWithoutRef<"header">;

const Header: React.FC<HeaderProps> = ({ className, ...props }) => {
  const intl = useIntl();
  const scrollingDown = useScrollingDown();

  return (
    <header
      className={clsx(styles.root, className)}
      data-nav-hidden={scrollingDown}
      {...props}
    >
      <LogoLink className={styles.logo} />
      <NavLinks.Root
        className={styles.nav}
        aria-label={intl.formatMessage({ id: "navLinks.label" })}
      >
        <NavLinks.Item href="/#work">
          <FormattedMessage id="navLinks.work" />
        </NavLinks.Item>
        <NavLinks.Item href="/#about">
          <FormattedMessage id="navLinks.about" />
        </NavLinks.Item>
        <NavLinks.Item href="/#contact">
          <FormattedMessage id="navLinks.contact" />
        </NavLinks.Item>
        <NavLinks.Item
          href={data.contact.cv}
          arrow="up-right"
          target="_blank"
          data-hide-on="phone"
        >
          <FormattedMessage id="navLinks.cv" />
        </NavLinks.Item>
      </NavLinks.Root>
      <ThemeToggle className={styles.themeToggle} />
    </header>
  );
};

export default Header;
