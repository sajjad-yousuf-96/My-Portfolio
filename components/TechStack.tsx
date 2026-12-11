import { stack } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function TechStack() {
  return (
    <section id="stack" className="section-glow scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="A focused stack I can demonstrate."
            description="Tools used in day-to-day ERP, backend and integration work — not an exhaustive logo wall."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((group, index) => (
            <Reveal key={group.category} delay={index * 60} direction="scale">
              <article className="card-lift rounded-2xl border border-line bg-bg-card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="tech-chip rounded-lg border border-line bg-bg-elevated px-3 py-1.5 text-sm text-text"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
