import type { PropsWithChildren } from "react";

import styles from "./layout.module.css";

export default function WorkLayout({ children }: PropsWithChildren) {
  return <article className={styles.root}>{children}</article>;
}
