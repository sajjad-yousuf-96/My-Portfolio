import { education, experience } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Odoo engineering across implementation teams and live systems."
          />
        </Reveal>
        <ol className="mt-12 space-y-6">
          {experience.map((item, index) => (
            <Reveal
              key={`${item.company}-${item.period}`}
              delay={index * 80}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <li className="card-lift rounded-2xl border border-line bg-bg-card p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-text">{item.role}</h3>
                  <p className="text-sm text-muted">{item.period}</p>
                </div>
                <p className="mt-1 text-sm text-accent">
                  {item.company} · {item.place}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-6 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.school} delay={index * 100} direction="scale">
              <article className="card-lift rounded-2xl border border-line p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-accent">Education</p>
                <h3 className="mt-2 font-semibold text-text">{item.credential}</h3>
                <p className="mt-1 text-sm text-muted">
                  {item.school} · {item.place}
                </p>
                <p className="mt-1 text-sm text-muted">{item.period}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
