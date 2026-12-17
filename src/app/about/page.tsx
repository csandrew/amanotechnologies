import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "AMANO Technologies is an independent Kenyan technology company building practical technology around real organisational needs.",
};

const faqs = [
  ["How do I pay?", "A 60% deposit starts the project. The 40% balance is due on completion, before handover or launch."],
  ["When does the timeline start?", "Once we receive your deposit, content and materials."],
  ["How many design revisions are included?", "Two rounds, unless agreed otherwise."],
  ["Are hosting and licences included?", "Third-party charges may be billed separately. We tell you before purchase."],
  ["Who owns the work?", "Ownership and licensing are set out in your project agreement."],
  ["Do you provide support after launch?", "Yes, through a care plan or a separate support agreement."],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About AMANO Technologies"
        title="Practical technology, built around your needs"
        description="AMANO Technologies is an independent Kenyan technology company building practical technology around real organisational needs."
      />
      <section className="section">
        <Container>
          <div className="split">
            <Reveal>
              <div className="content-prose">
                <SectionHeading eyebrow="Our mission" title="Technology That Simplify How People Work." />
                <p>To develop intelligent, accessible and impactful technologies that simplify how people, businesses and institutions operate.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="visual-box">
                <div className="visual-label"><span>AMANO Technologies</span><span>Practical · Integrated · Reliable</span></div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <Reveal><SectionHeading eyebrow="What guides us" title="Four Principles for Every Project." /></Reveal>
          <div className="service-grid">
            {[
              ["Practical", "Every solution addresses a real need."],
              ["Integrated", "People, processes and systems work together."],
              ["Reliable", "We support what we deliver."],
              ["Scalable", "What we build can grow with you."],
            ].map(([title, text], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <Card className="service-card"><span className="number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal><SectionHeading eyebrow="Frequently asked questions" title="Questions Before You Start." /></Reveal>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
