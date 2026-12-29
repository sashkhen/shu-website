import clsx from "clsx";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { FormattedMessage } from "react-intl";

import ArrowIcon from "@/icons/ArrowIcon";

import styles from "./Link.module.css";

export type LinkProps = ComponentProps<typeof NextLink> & {
  arrow?: "right" | "up-right";
};

const Link: React.FC<LinkProps> = ({
  arrow,
  className,
  children,
  target,
  ...props
}) => {
  return (
    <NextLink
      className={clsx(styles.root, className)}
      target={target}
      {...props}
    >
      {children}
      {arrow ? (
        <ArrowIcon
          className={styles.arrow}
          direction={arrow}
          strokeWidth={2}
          data-direction={arrow}
        />
      ) : null}
      {target === "_blank" ? (
        <span className="sr-only">
          <FormattedMessage id="link.newTab" />
        </span>
      ) : null}
    </NextLink>
  );
};

export default Link;
