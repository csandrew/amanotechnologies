import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected AMANO Technologies projects for different businesses and organisations.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work for real sectors"
        description="Project areas that show how AMANO approaches tasks and creates efficient processes."
      />
      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Selected projects"
              title="Built Around The Organisation."
              description="Project scopes and outcomes should be confirmed against the live delivery record before publishing detailed claims or metrics."
            />
          </Reveal>
          <PortfolioShowcase />
        </Container>
      </section>
    </>
  );
}
