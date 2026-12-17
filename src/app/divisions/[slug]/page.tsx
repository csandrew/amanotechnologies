import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Button, Card, Container, SectionHeading } from "@/components/ui";
import { divisions } from "@/lib/site";

const detail = {
  digital: {
    headline: "Production Software Built Around Real Work.",
    intro: "AMANO engineers web applications, APIs and backend systems around the operational requirements they must support.",
    benefits: ["Clear application architecture", "Responsive user experiences", "Maintainable backend services", "Reliable deployment foundations"],
    example: "A web application can bring customer data, operational workflows and APIs into one maintainable platform.",
  },
  creative: {
    headline: "AI and Automation Applied With Purpose.",
    intro: "AMANO integrates AI and automation where it can reduce repetitive work, improve response speed and support better decisions.",
    benefits: ["Focused automation opportunities", "Human review where required", "Connected tools and data", "Measurable operational gains"],
    example: "An AI-assisted workflow can classify requests, prepare responses and update systems while keeping people in control.",
  },
  systems: {
    headline: "Systems Engineered for Better Operations.",
    intro: "AMANO develops connected business platforms and integrations that simplify operations, manage information and improve efficiency.",
    benefits: ["Purpose-built workflows", "Connected operational data", "Maintainable software architecture", "Practical automation and integrations"],
    example: "A business dashboard can bring inventory, customer data, payment information and operational reporting into a clear interface.",
  },
  innovation: {
    headline: "Digital Products Designed to Scale.",
    intro: "AMANO develops and iterates software products with architecture, delivery and user feedback planned from the start.",
    benefits: ["Validated MVP scope", "Architecture for growth", "User-focused iteration", "Maintainable product delivery"],
    example: "A digital product can begin with a focused MVP, validate real user needs and expand only when evidence supports it.",
  },
} as const;

type DivisionSlug = keyof typeof detail;

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) return {};
  return {
    title: division.name,
    description: division.description,
  };
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division || !(slug in detail)) notFound();
  const content = detail[slug as DivisionSlug];

  return (
    <>
      <PageHero eyebrow={`${division.name} / ${division.label}`} title={content.headline} description={content.intro} />
      <section className="section">
        <Container>
          <div className="split">
            <Reveal>
              <div>
                <SectionHeading eyebrow="Services" title="Focused Capabilities." />
                <ul className="detail-list">{division.services.map((service) => <li key={service}>{service}</li>)}</ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}><div className="visual-box"><div className="visual-label"><span>{division.name}</span><span>{division.label}</span></div></div></Reveal>
          </div>
        </Container>
      </section>
      <section className="section section-soft">
        <Container>
          <Reveal><SectionHeading eyebrow="Benefits" title="Designed for Clear Business Outcomes." /></Reveal>
          <div className="trust-grid">
            {content.benefits.map((benefit, index) => (
              <Card key={benefit} className="trust-card"><span className="number">0{index + 1}</span><h3>{benefit}</h3></Card>
            ))}
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <Reveal>
            <div className="tech-panel">
              <SectionHeading eyebrow="Project example" title="A Connected Outcome." description={content.example} />
              <Button href="/contact">Discuss a project</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
