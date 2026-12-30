"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";
import { useEffect, useRef } from "react";
import { FormattedMessage } from "react-intl";

import { Button } from "@/ui/Button";
import { Link } from "@/ui/Link";

import { LabelBar } from "../LabelBar";
import styles from "./PageError.module.css";

export type PageErrorProps = Omit<ComponentProps<"div">, "children"> & {
  /** Renders the crashed page again. */
  onRetry: () => void;
};

/** Takes the place of a page that crashed. */
const PageError: React.FC<PageErrorProps> = ({
  onRetry,
  className,
  ...props
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // the focused element may be gone with the page, and screen readers announce the title
  useEffect(() => titleRef.current?.focus(), []);

  return (
    <div className={clsx(styles.root, className)} {...props}>
      <h1 ref={titleRef} className={styles.title} tabIndex={-1}>
        <FormattedMessage id="error.title" />
      </h1>
      <p className={styles.text}>
        <LabelBar>
          <FormattedMessage id="error.text" />
        </LabelBar>
      </p>
      <p className={styles.hint}>
        <FormattedMessage id="error.hint" />
      </p>
      <div className={styles.actions}>
        <Button onClick={onRetry}>
          <FormattedMessage id="error.retry" />
        </Button>
        <Link
          href="/"
          arrow="right"
          onNavigate={(event) => {
            // a full load: client navigation does nothing if the home page crashed
            event.preventDefault();
            window.location.assign("/");
          }}
        >
          <FormattedMessage id="error.home" />
        </Link>
      </div>
    </div>
  );
};

export default PageError;
