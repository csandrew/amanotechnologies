import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { Container } from "@/components/ui";

const services = [
  ["Web & mobile app development", "/services#web-development"],
  ["Business systems", "/services#business-management-systems"],
  ["AI and automation", "/services#ai-and-automation"],
  ["Support and security", "/services#support-and-security"],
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
              Book a free consultation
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
              {services.map(([service, href]) => (
                <Link key={service} href={href}>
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
                Email:{" "}
                <a href="mailto:hello@amanotechnologies.co.ke">hello@amanotechnologies.co.ke</a>
              </span>
              <span>Location: Nairobi, Kenya</span>
              <span>Business hours: 8:00 AM - 5:00 PM EAT, Monday - Friday</span>
              <span>WhatsApp messages outside business hours are answered as soon as possible.</span>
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
