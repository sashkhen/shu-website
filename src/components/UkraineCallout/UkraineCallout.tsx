"use client";

import clsx from "clsx";
import { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import data from "@/constants/data.json";
import { Callout, type CalloutProps } from "@/ui/Callout";
import { Link } from "@/ui/Link";
import { ukraineCallout } from "@/user-preferences/callout";
import { setPreference } from "@/user-preferences/client";

import styles from "./UkraineCallout.module.css";

export type UkraineCalloutProps = Partial<Omit<CalloutProps, "children">>;

const UkraineCallout: React.FC<UkraineCalloutProps> = ({
  className,
  onClose,
  ...props
}) => {
  const intl = useIntl();
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <Callout
      aria-label={intl.formatMessage({ id: "ukraineCallout.label" })}
      className={clsx(styles.root, className)}
      onClose={() => {
        setPreference(ukraineCallout, "closed");
        setOpen(false);
        // the focused button disappears, and focus would be lost with it
        document
          .querySelector<HTMLElement>("header a")
          ?.focus({ preventScroll: true });
        onClose?.();
      }}
      {...props}
    >
      <FormattedMessage
        id="ukraineCallout.text"
        values={{
          link: (chunks) => (
            <Link
              key="link"
              href={data.donate}
              arrow="up-right"
              target="_blank"
            >
              {chunks}
            </Link>
          ),
        }}
      />
    </Callout>
  );
};

export default UkraineCallout;
