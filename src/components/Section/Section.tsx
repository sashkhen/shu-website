"use client";

import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import { FormattedMessage } from "react-intl";

import ShapeIcon, { type Shape } from "@/icons/ShapeIcon";

import styles from "./Section.module.css";

export type SectionProps = ComponentPropsWithoutRef<"section"> & {
  id: string;
  number: string;
  /** Message id of the title in the label. */
  titleId: string;
  shape: Shape;
  color: "orange" | "yellow" | "green" | "blue" | "purple" | "pink";
};

const Section: React.FC<SectionProps> = ({
  id,
  number,
  titleId,
  shape,
  color,
  className,
  children,
  ...props
}) => {
  const labelId = `${id}-label`;

  return (
    <section
      id={id}
      aria-labelledby={labelId}
      className={clsx(styles.root, className)}
      {...props}
    >
      <p className={styles.label}>
        <ShapeIcon
          shape={shape}
          className={styles.shape}
          size="0.875rem"
          color={`var(--color-${color})`}
          fill="currentColor"
        />
        <span id={labelId}>
          <FormattedMessage
            id="section.label"
            values={{ number, title: <FormattedMessage id={titleId} /> }}
          />
        </span>
      </p>
      {children}
    </section>
  );
};

export default Section;
