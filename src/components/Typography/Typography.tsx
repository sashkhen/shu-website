import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Typography.module.scss";

type HeadingBaseProps = ComponentPropsWithoutRef<"h1">;

type ParagraphBaseProps = ComponentPropsWithoutRef<"p">;

const H1: React.FC<HeadingBaseProps> = ({ className, ...props }) => {
  return <h1 className={clsx(styles.h1, className)} {...props} />;
};

const H2: React.FC<HeadingBaseProps> = ({ className, ...props }) => {
  return <h2 className={clsx(styles.h2, className)} {...props} />;
};

const H3: React.FC<HeadingBaseProps> = ({ className, ...props }) => {
  return <h3 className={clsx(styles.h3, className)} {...props} />;
};

const P: React.FC<
  ParagraphBaseProps & {
    size?: "small" | "medium" | "large";
  }
> = ({ size = "medium", className, ...props }) => {
  return (
    <p className={clsx(styles.p, className)} data-size={size} {...props} />
  );
};

const Typography = {
  H1,
  H2,
  H3,
  P,
};

export default Typography;
