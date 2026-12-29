import clsx from "clsx";
import type { ComponentProps } from "react";

import styles from "./TemplateName.module.css";

export type TemplateNameProps = ComponentProps<"div">;

const TemplateName: React.FC<TemplateNameProps> = ({ className, ...props }) => {
  return <div className={clsx(styles.root, className)} {...props} />;
};

export default TemplateName;
