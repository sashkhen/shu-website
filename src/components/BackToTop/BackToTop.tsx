"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { useIntl } from "react-intl";

import useOnScroll from "@/hooks/useOnScroll";
import ArrowIcon from "@/icons/ArrowIcon";
import { Button, type ButtonProps } from "@/ui/Button";

import styles from "./BackToTop.module.css";

export type BackToTopProps = ButtonProps;

const BackToTop: React.FC<BackToTopProps> = ({
  className,
  onClick,
  children = <ArrowIcon direction="up" strokeWidth={1.75} />,
  ...props
}) => {
  const intl = useIntl();
  const label = intl.formatMessage({ id: "backToTop.label" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!!window.scrollY);
  }, []);

  useOnScroll(() => {
    setVisible(!!window.scrollY);
  }, 100);

  return (
    <Button
      className={clsx(styles.root, className)}
      data-hidden={!visible || undefined}
      size="large"
      shape="circle"
      aria-label={label}
      title={label}
      onClick={(e) => {
        window.scrollTo(0, 0);
        // the button hides at the top and would leave focus at the end of the page
        document
          .querySelector<HTMLElement>("header a")
          ?.focus({ preventScroll: true });
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default BackToTop;
