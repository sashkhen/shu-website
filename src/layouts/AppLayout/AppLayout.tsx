import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

import styles from "./AppLayout.module.css";

type BaseProps = ComponentProps<"div">;

type AppLayoutProps = BaseProps & {
  callouts?: ReactNode;
};

const AppLayout: React.FC<AppLayoutProps> = ({
  callouts,
  children,
  className,
  ...props
}) => {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      <div>{callouts}</div>
      <Header />
      <main className={styles.main}>{children}</main>
      <Footer />
      <BackToTop className={styles.backToTop} />
    </div>
  );
};

export default AppLayout;
