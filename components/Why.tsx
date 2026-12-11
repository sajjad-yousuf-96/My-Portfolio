import { reasons } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Why() {
  return (
    <section id="why" className="section-glow scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why work with me"
            title="Reliable engineering for business-critical systems."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 60} direction="scale">
              <article className="card-lift h-full rounded-2xl border border-line p-6">
                <h3 className="text-base font-semibold text-text">{reason.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{reason.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
