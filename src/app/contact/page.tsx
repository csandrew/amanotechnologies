import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell AMANO Technologies what you need and request a practical next step.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let us discuss your project"
        description="Tell us what you need. We will recommend a practical next step."
      />
      <section className="section">
        <Container>
          <div className="contact-grid">
            <Reveal>
              <div>
                <SectionHeading eyebrow="Project details" title="A Clear First Conversation." description="Share your organisation, the service you need and the result you want." />
                <div className="contact-details">
                  <div className="contact-detail"><strong>Phone</strong><span>0735916581</span></div>
                  <div className="contact-detail"><strong>WhatsApp</strong><span>0735916581</span></div>
                  <div className="contact-detail"><strong>Email</strong><span>hello@amano.co.ke</span></div>
                  <div className="contact-detail"><strong>Location</strong><span>Nairobi, Kenya</span></div>
                  <div className="contact-detail"><strong>Business hours</strong><span>9:00 AM - 5:00 PM, Monday - Friday</span></div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}><ContactForm /></Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
