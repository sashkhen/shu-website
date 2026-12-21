import type { Metadata } from "next";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "TemplateName",
};

export default function TemplateName() {
  return <div className={styles.root}></div>;
}
