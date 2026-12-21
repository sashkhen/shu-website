import type { Metadata } from "next";

import { HeroContact } from "@/components/HeroContact";
import { Social } from "@/components/Social";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
};

export default async function Contact() {
  return (
    <div className={styles.root}>
      <HeroContact />
      <section>
        <Social />
      </section>
    </div>
  );
}
