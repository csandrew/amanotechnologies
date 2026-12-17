import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Card, Container, SectionHeading } from "@/components/ui";
import { divisions } from "@/lib/site";

export const metadata: Metadata = {
  title: "AMANO Expertise & Projects",
  description: "Explore AMANO software engineering, AI automation, systems integration, digital products and project capabilities.",
};

export default function DivisionsPage() {
  return (
    <>
      <PageHero eyebrow="Expertise & Projects" title="Technology Built Around Real Outcomes." description="Explore our engineering capabilities and the project areas AMANO can deliver independently or as one integrated solution." />
      <section className="section">
        <Container>
          <div className="division-grid">
            {divisions.map((division, index) => (
              <Reveal key={division.slug} delay={index * 0.07}>
                <Card className="division-card">
                  <span className="division-card-label">{division.label}</span>
                  <h3>{division.name}</h3>
                  <p>{division.description}</p>
                  <ul>{division.services.map((service) => <li key={service}>{service}</li>)}</ul>
                  <Link href={`/divisions/${division.slug}`} className="button-text">Explore {division.name}</Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-soft">
        <Container>
          <Reveal><SectionHeading eyebrow="Project focus" title="Selected Capabilities, Presented Honestly." description="A clear view of the project categories AMANO can support." /></Reveal>
          <div className="solution-grid">
            {[
              ["Digital Experience", "Websites, e-commerce and connected online infrastructure."],
              ["Brand System", "Identity, visual communication and brand presentation."],
              ["Business Application", "Custom systems, dashboards and operational software."],
              ["Automation", "Reporting, customer support and workflow automation."],
              ["Education Technology", "Portals, student systems and institutional platforms."],
              ["Technology Research", "AI, data and emerging technology exploration."],
            ].map(([title, text], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <Card className="project-card"><span>Project category</span><h3>{title}</h3><p>{text}</p></Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      {/*<section className="section section-soft">
        <Container>
          <Reveal><SectionHeading eyebrow="Portfolio status" title="Verified Work Will Be Added When Available." description="AMANO does not publish fake testimonials, invented client logos or speculative statistics. Project examples will be added only when they can be verified and approved." /></Reveal>
        </Container> 
      </section> */}
    </>
  );
}
