"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { useIntl } from "react-intl";

import useOnScroll from "@/hooks/useOnScroll";

import { Button, type ButtonProps } from "../Button";
import styles from "./BackToTop.module.css";

export type BackToTopProps = ButtonProps & {};

const BackToTop: React.FC<BackToTopProps> = ({
  className,
  onClick,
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
      size="medium"
      shape="circle"
      aria-label={label}
      title={label}
      onClick={(e) => {
        window.scrollTo(0, 0);
        onClick?.(e);
      }}
      {...props}
    >
      ☝️
    </Button>
  );
};

export default BackToTop;
