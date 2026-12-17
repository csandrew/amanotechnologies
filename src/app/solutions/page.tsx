import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Button, Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Practical technology solutions for startups, growing SMEs, retail, education and enterprise organisations.",
};

const solutions = [
  {
    name: "Startup",
    target: "New businesses and professionals",
    price: "From KES 25,000",
    includes: ["Website up to 5 pages", "Contact form", "WhatsApp link", "Business email setup help"],
  },
  {
    name: "Business",
    target: "Growing SMEs",
    price: "KES 65,000",
    includes: ["Website up to 8 pages", "Google Business Profile", "Basic SEO", "Analytics", "Email setup help", "Enquiry management"],
  },
  {
    name: "Retail",
    target: "Shops and distributors",
    price: "KES 135,000",
    includes: ["Online store", "Inventory and order management", "M-Pesa", "Sales dashboard", "Order notifications"],
  },
  {
    name: "Education",
    target: "Schools and colleges",
    price: "KES 150,000",
    includes: ["Website", "Online enquiries", "Student registration", "Portal and records", "Admin dashboard", "Notifications"],
  },
  {
    name: "Enterprise",
    target: "Large organisations and NGOs",
    price: "KES 250,000",
    includes: ["Custom platforms", "Management systems", "Integrations", "Reporting and automation"],
  },
] as const;

const carePlans = [
  ["Basic", "KES 3,000", "Routine updates, monthly backups, security monitoring, technical support"],
  ["Business", "KES 6,000", "Basic, plus more frequent backups, plugin updates, security checks, minor edits, priority support"],
  ["Premium", "KES 12,000", "Business, plus performance monitoring, regular content updates, advanced support and improvements"],
] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Practical solutions for your organisation"
        description="Choose a starting point based on your organisation and the work you need to improve."
      />
      <section className="section">
        <Container>
          <Reveal><SectionHeading eyebrow="Solution packages" title="A Clear Starting Point." /></Reveal>
          <div className="solution-grid">
            {solutions.map((solution, index) => (
              <Reveal key={solution.name} delay={index * 0.06}>
                <Card className="solution-card">
                  <span className="number">0{index + 1}</span>
                  <h3>{solution.name}</h3>
                  <strong>{solution.target}</strong>
                  <div className="price">{solution.price}</div>
                  <ul className="detail-list">
                    {solution.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Button href="/contact" variant="text">Get a quote</Button>
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="form-note">School fees, examinations and parent portals are quoted separately.</p>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <Reveal><SectionHeading eyebrow="Care plans" title="Support After Launch." description="Ongoing maintenance and technical support, priced per month." /></Reveal>
          <div className="pricing-grid">
            {carePlans.map(([name, price, includes], index) => (
              <Reveal key={name} delay={index * 0.06}>
                <Card className="price-card">
                  <h3>{name}</h3>
                  <div className="price">{price}<small>/month</small></div>
                  <p>{includes}</p>
                  <Button href="/contact">Enquire about {name}</Button>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
