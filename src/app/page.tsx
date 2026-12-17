"use client";

import { Button, Container } from "@/components/ui";
import { motion } from "framer-motion";

const services = [
  ["Web development", "Mobile-friendly business websites and online stores."],
  ["M-Pesa and payments", "Payments built into your website or business system."],
  ["Custom software", "Portals, web applications, dashboards and APIs."],
  ["Business systems", "Inventory, point-of-sale, booking and school systems."],
  ["AI and automation", "Assistants, notifications and reports that cut repetitive work."],
  ["Hosting and email", "Domains, hosting, business email and backups."],
  ["SEO and visibility", "Search optimisation and Google Business Profile setup."],
  ["Support and security", "Updates, monitoring, audits and technical support."],
] as const;

const steps = [
  ["Discover", "We study how you work and send a written scope and quote."],
  ["Design", "You see the screens before development starts."],
  ["Build", "We develop in short stages and show working features."],
  ["Launch and support", "We deploy, monitor and improve your system."],
] as const;

const solutions = [
  "Startup",
  "Business",
  "Retail",
  "Education",
  "Enterprise",
] as const;

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Container>
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-extrabold leading-[1.05] tracking-[-.06em] sm:text-7xl lg:text-8xl"
              >
                We design, build, and ship
                <span className="text-gold"> digital products</span> that work in the real world
              </motion.h1>
              <p>
                We turn ideas into practical digital solutions, creating websites,
                business software and automation that solve real problems and help
                organisations grow.
              </p>
              <div className="home-actions">
                <Button href="/contact">Get a quote</Button>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="hero-skills"
              >
                {[
                  "Web Development",
                  "Business Systems",
                  "AI & Automation",
                  "M-Pesa Payments",
                ].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      <section id="services" className="home-section">
        <Container>
          <h2 className="home-section-title">Software and digital services</h2>
          <div className="home-services-grid">
            {services.map(([title, description]) => (
              <article key={title} className="home-service">
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="home-section home-section-mint">
        <Container>
          <h2 className="home-section-title">
            From first conversation to live system
          </h2>
          <ol className="home-process-grid">
            {steps.map(([title, description]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="home-section">
        <Container>
          <div className="home-solutions-head">
            <div>
              <h2 className="home-section-title">Solutions for different needs</h2>
              <p>
                Choose a practical starting point based on your organisation and
                the work you need to improve.
              </p>
            </div>
            <Button href="/solutions" variant="secondary">
              View solutions
            </Button>
          </div>
          <div className="home-solutions-grid">
            {solutions.map((solution) => (
              <article key={solution}>
                <h3>{solution}</h3>
                <p>Practical technology shaped around your requirements.</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="contact" className="home-cta">
        <Container>
          <div className="home-cta-inner">
            <div>
              <h2>Start your project</h2>
              <p>
                Tell us what you need. We will recommend a practical next step.
              </p>
            </div>
            <Button href="/contacts-form" variant="secondary">
              Send an enquiry
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
