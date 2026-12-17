import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { Container } from "@/components/ui";

const services = [
  "Web development",
  "Business systems",
  "AI and automation",
  "Support and security",
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-about">
            <Link href="/" className="footer-brand">
              <strong>AMANO <span className="text-gold-muted">Technologies</span></strong>
            </Link>
            <p>{siteConfig.description}</p>
            <p className="footer-tagline">{siteConfig.tagline}</p>
            <Link href="/contact" className="footer-cta">
              Get a quote
            </Link>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            <nav aria-label="Footer navigation">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <h2>Services</h2>
            <nav aria-label="Footer services">
              {services.map((service) => (
                <Link key={service} href="/services">
                  {service}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column footer-contact">
            <h2>Contact</h2>
            <address>
              <span>
                Phone:{" "}
                <a href={`tel:${siteConfig.phone}`}>+254 735 916 581</a>
              </span>
              <span>
                WhatsApp:{" "}
                <a href={`https://wa.me/${siteConfig.whatsapp}`}>+254 735 916 581</a>
              </span>
              <span>
                Email:{" "}
                <a href="mailto:hello@amano.co.ke">hello@amano.co.ke</a>
              </span>
              <span>Location: Nairobi, Kenya</span>
              <span>Business hours: 9:00 AM - 5:00 PM, Monday - Friday</span>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 AMANO Technologies. All rights reserved.</p>
          <nav aria-label="Legal links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
