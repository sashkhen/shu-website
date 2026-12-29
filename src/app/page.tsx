import { About } from "@/components/About";
import { CaseStudy } from "@/components/CaseStudy";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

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
      >
        <About />
      </Section>
      <Section
        id="contact"
        number="05"
        titleId="section.contact"
        shape="circle"
        color="blue"
      >
        <Contact />
      </Section>
    </>
  );
}
