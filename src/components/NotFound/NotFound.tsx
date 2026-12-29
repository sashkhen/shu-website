import clsx from "clsx";
import type { ComponentProps } from "react";
import { FormattedMessage } from "react-intl";

import { Link } from "@/ui/Link";

import { LabelBar } from "../LabelBar";
import styles from "./NotFound.module.css";

export type NotFoundProps = Omit<ComponentProps<"div">, "children">;

const NotFound: React.FC<NotFoundProps> = ({ className, ...props }) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <h1 className={styles.title}>
        <FormattedMessage id="notFound.title" />
      </h1>
      <p className={styles.text}>
        <LabelBar>
          <FormattedMessage id="notFound.text" />
        </LabelBar>
      </p>
      <Link className={styles.link} href="/" arrow="right">
        <FormattedMessage id="notFound.back" />
      </Link>
    </div>
  );
};

export default NotFound;
