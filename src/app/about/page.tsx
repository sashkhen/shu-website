import type { Metadata } from "next";

import { Experiences } from "@/components/Experiences";
import HeroAbout from "@/components/HeroAbout/HeroAbout";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
};

export default async function About() {
  return (
    <div className={styles.root}>
      <HeroAbout className={styles.heading} />
      <Experiences />
    </div>
  );
}
