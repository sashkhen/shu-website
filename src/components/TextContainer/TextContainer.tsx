import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./TextContainer.module.scss";

type BaseProps = ComponentPropsWithoutRef<"div">;

export type TextContainerProps = BaseProps & {};

const TextContainer: React.FC<TextContainerProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      {children}
    </div>
  );
};

export default TextContainer;
