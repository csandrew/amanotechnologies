import { Container, Eyebrow } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="hero-grid" aria-hidden="true" />
      <Container>
        <div className="page-hero-content">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </Container>
    </section>
  );
}
