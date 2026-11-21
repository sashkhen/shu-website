import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./TemplateName.module.scss";

type BaseProps = ComponentPropsWithoutRef<"div">;

export type TemplateNameProps = BaseProps & {};

const TemplateName: React.FC<TemplateNameProps> = ({ className, ...props }) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      {JSON.stringify(props)}
    </div>
  );
};

export default TemplateName;
