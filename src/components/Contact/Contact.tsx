"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import data from "@/constants/data.json";
import { NavLinks } from "@/ui/NavLinks";

import { LabelBar } from "../LabelBar";
import styles from "./Contact.module.css";

const LINKS = [
  { label: "GitHub", href: data.contact.github },
  { label: "LinkedIn", href: data.contact.linkedin },
  { label: "CodePen", href: data.contact.codepen },
  { label: "CV", href: data.contact.cv },
];

export type ContactProps = Omit<ComponentProps<"div">, "children">;

const Contact: React.FC<ContactProps> = ({ className, ...props }) => {
  const intl = useIntl();

  return (
    <div className={clsx(styles.root, className)} {...props}>
      <h2 className={styles.title}>
        <FormattedMessage id="contact.heading" />
      </h2>
      <a className={styles.email} href={`mailto:${data.contact.email}`}>
        <LabelBar>{data.contact.email}</LabelBar>
      </a>
      <NavLinks.Root
        className={styles.links}
        aria-label={intl.formatMessage({ id: "contact.links" })}
      >
        {LINKS.map(({ label, href }) => (
          <NavLinks.Item
            key={label}
            href={href}
            arrow="up-right"
            target="_blank"
          >
            {label}
          </NavLinks.Item>
        ))}
        <NavLinks.Item href={data.donate} arrow="up-right" target="_blank">
          <FormattedMessage id="contact.donate" />
        </NavLinks.Item>
      </NavLinks.Root>
    </div>
  );
};

export default Contact;
