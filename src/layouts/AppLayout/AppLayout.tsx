import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

import styles from "./AppLayout.module.css";

type BaseProps = ComponentPropsWithoutRef<"div">;

type AppLayoutProps = BaseProps & {};

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
      <BackToTop className={styles.backToTop} />
    </div>
  );
};

export default AppLayout;
