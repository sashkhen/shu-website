import type { Metadata } from "next";

import { METADATA } from "@/constants/metadata";

import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: `TemplateName | ${METADATA.title}`,
};

export default function TemplateName() {
  return <div className={styles.root}></div>;
}
