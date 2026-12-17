"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Button, Card } from "@/components/ui";

const projects = [
  {
    name: "Technical Drawers",
    sector: "Retail",
    url: "https://technical-drawers.co.ke",
    image: "/technical-drawers.png",
    summary:
      "A Nairobi retail project for engineering drawing sets, calculators and safety equipment.",
    scope: ["Retail website", "Product discovery", "Local payment and commerce workflows"],
  },
  {
    name: "eSprings Schools",
    sector: "Education",
    url: "https://espringsschools.com",
    image: "/esprings-school.png",
    summary:
      "A school project focused on institutional information and easier access for prospective families.",
    scope: ["School website", "Admissions journey", "Information and contact workflows"],
  },
] as const;

const testimonials = [
  {
    text: "Placeholder referral text. Replace this with an approved client testimonial.",
    name: "Client Name 1",
    role: "Position, Organisation",
  },
  {
    text: "Placeholder referral text. Replace this with an approved client testimonial.",
    name: "Client Name 2",
    role: "Position, Organisation",
  },
  {
    text: "Placeholder referral text. Replace this with an approved client testimonial.",
    name: "Client Name 3",
    role: "Position, Organisation",
  },
  {
    text: "Placeholder referral text. Replace this with an approved client testimonial.",
    name: "Client Name 4",
    role: "Position, Organisation",
  },
] as const;

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `project-details-${project.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`;

  return (
    <Card className="project-card portfolio-project-card">
      <div className="portfolio-project-image">
        <Image
          src={project.image}
          alt={`${project.name} project preview`}
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 560px"
        />
      </div>
      <span>{project.sector} project</span>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>

      <div className="portfolio-project-actions">
        <Button href={project.url} variant="text">Visit live project</Button>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="portfolio-detail-button"
        >
          {isExpanded ? "Hide details" : "Read more"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={detailsId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="portfolio-project-details"
          >
            <div>
              <strong>01. Problem</strong>
              <p>{project.summary}</p>
            </div>
            <div>
              <strong>02. What was built</strong>
              <ul className="detail-list">
                {project.scope.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <strong>03. Key decisions</strong>
              <p>Delivery decisions should be confirmed against the project record before publication.</p>
            </div>
            <div>
              <strong>04. Challenge and solution</strong>
              <p>Technical constraints and implementation notes are pending verification.</p>
            </div>
            <div>
              <strong>05. Results and improvements</strong>
              <p>Verified outcomes and future improvements will be published when available.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function PortfolioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  return (
    <>
      <div className="solution-grid portfolio-project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      <section className="portfolio-testimonials" aria-labelledby="referrals-title">
        <div className="section-heading section-heading-center">
          <div className="eyebrow"><span className="eyebrow-dot" />Referrals</div>
          <h2 id="referrals-title">What people we have worked with say.</h2>
        </div>

        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={activeIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              aria-live="polite"
            >
              <div className="testimonial-stars" aria-label="Placeholder rating">★★★★★</div>
              <p>&ldquo;{testimonial.text}&rdquo;</p>
              <footer>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="testimonial-controls">
            <button type="button" onClick={showPrevious} aria-label="Previous testimonial" disabled={testimonials.length < 2}>←</button>
            <span aria-label={`Testimonial ${activeIndex + 1} of ${testimonials.length}`}>
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button type="button" onClick={showNext} aria-label="Next testimonial" disabled={testimonials.length < 2}>→</button>
          </div>
        </div>
      </section>
    </>
  );
}
