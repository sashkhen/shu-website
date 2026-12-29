import { CaseStudy } from "@/components/CaseStudy";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

import styles from "./page.module.css";

export default async function Home() {
  return (
    <>
      <Hero />
      <Section
        id="work"
        number="03"
        titleId="section.work"
        shape="square"
        color="pink"
      >
        <CaseStudy />
      </Section>
      <Section
        id="about"
        number="04"
        titleId="section.about"
        shape="cross"
        color="purple"
        className={styles.empty}
      />
      <Section
        id="contact"
        number="05"
        titleId="section.contact"
        shape="circle"
        color="blue"
        className={styles.empty}
      />
    </>
  );
}
