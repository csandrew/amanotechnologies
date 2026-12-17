import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Button, Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, mobile applications, business systems and automation designed around how your organisation works.",
};


const services = [
  [
    "Web & Mobile App Development",
    "Fast, mobile-friendly business websites and online stores, ready for search engines.",
    "Explore web & mobile app development"
  ],
  [
    "M-Pesa and Payment Integration",
    "Accept payments on your website or business system, with M-Pesa built into the customer journey.",
    "Explore payments"
  ],
  [
    "Custom Software Development",
    "Portals, web applications, dashboards and APIs built for your processes.",
    "Explore custom software"
  ],
  [
    "Business Management Systems",
    "Inventory, point-of-sale, customer, booking and school systems that keep records in order.",
    "Explore business systems"
  ],
  [
    "AI and Automation",
    "AI assistants, automated notifications and reports that cut repetitive work.",
    "Explore automation"
  ],
  [
    "Hosting and Business Email",
    "Domains, hosting, professional email and backups to keep you online.",
    "Explore hosting"
  ],
  [
    "SEO and Online Visibility",
    "Search optimisation and Google Business Profile setup that help customers find you.",
    "Explore SEO"
  ],
  [
    "Support and Security",
    "Updates, security monitoring, audits and technical support after launch.",
    "Explore support"
  ],
] as const;


export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Software and digital services"
        description="Websites, mobile applications, business systems and automation, designed around how you work."
      />
      <section className="section">
        <Container>
          <Reveal><SectionHeading eyebrow="What we provide" title="A Practical Service for Every Stage." /></Reveal>
          <div className="service-grid">
            {services.map(([title, text, cta], index) => (
              <Reveal key={title} delay={index * 0.06} id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}>
                <Card className="service-card">
                  <span className="number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Button href="/contact" variant="text">{cta}</Button>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section section-soft">
        <Container>
          <Reveal>
            <div className="quotation">
              <SectionHeading
                eyebrow="Quote process"
                title="Written Scope. Clear Quote."
                description="We study how your organisation works, agree what success looks like and send a written scope and quote."
              />
              <ol>
                <li>Tell us what you need and what is not working.</li>
                <li>We clarify requirements, dependencies and the right next step.</li>
                <li>You receive a scope-based quote before work begins.</li>
              </ol>
              <Button href="/contact">Get a quote</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
