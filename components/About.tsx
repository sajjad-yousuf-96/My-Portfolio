import { about } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="section-glow scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="About" title={about.heading} />
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal direction="left">
            <div className="space-y-5 text-[1.02rem] leading-8 text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <div className="space-y-4">
            {about.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 90} direction="right">
                <article className="card-lift rounded-2xl border border-line bg-bg-card p-5">
                  <h3 className="text-sm font-semibold text-text">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
