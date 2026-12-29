"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";
import { useIntl } from "react-intl";

import CloseIcon from "@/icons/CloseIcon";

import { Button } from "../Button";
import styles from "./Callout.module.css";

export type CalloutProps = ComponentProps<"section"> & {
  /** Names the callout for screen readers. */
  "aria-label": string;
  /** Adds a close button. Hide the callout here, and move focus: the button is gone. */
  onClose?: () => void;
};

/** A bar across the page for an announcement. */
const Callout: React.FC<CalloutProps> = ({
  onClose,
  className,
  children,
  ...props
}) => {
  const intl = useIntl();
  const closeLabel = intl.formatMessage({ id: "callout.close" });

  return (
    <section className={clsx(styles.root, className)} {...props}>
      <div className={styles.text}>{children}</div>
      {onClose ? (
        <Button
          className={styles.close}
          size="small"
          aria-label={closeLabel}
          title={closeLabel}
          onClick={onClose}
        >
          <CloseIcon strokeWidth={1.75} />
        </Button>
      ) : null}
    </section>
  );
};

export default Callout;
