import clsx from "clsx";
import type { ComponentProps } from "react";
import { FormattedMessage } from "react-intl";

import data from "@/constants/data.json";

import styles from "./Footer.module.css";

export type FooterProps = Omit<ComponentProps<"footer">, "children">;

const Footer: React.FC<FooterProps> = ({ className, ...props }) => {
  return (
    <footer className={clsx(styles.root, className)} {...props}>
      <p>
        <FormattedMessage id="footer.copyright" values={{ name: data.name }} />
      </p>
      <p>
        <FormattedMessage id="footer.status" />
      </p>
    </footer>
  );
};

export default Footer;
