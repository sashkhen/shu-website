import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import { BackToTop } from "@/components/BackToTop";
import { LogoLink } from "@/components/LogoLink";
import { Navigation } from "@/components/Navigation";
import { ThemeModeButton } from "@/components/ThemeModeButton";
import { ThemeVariantButton } from "@/components/ThemeVariantButton";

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
      <header className={styles.header} data-sticky="true">
        <div className={clsx(styles.content, styles.navigation)}>
          <LogoLink className={styles.logo} />
          <Navigation />
        </div>
      </header>
      <main className={clsx(styles.main, styles.content)}>{children}</main>
      <div className={styles.actions}>
        <BackToTop raised />
        <ThemeModeButton raised />
        <ThemeVariantButton raised />
      </div>
    </div>
  );
};

export default AppLayout;
