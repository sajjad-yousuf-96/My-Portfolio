import { process } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Working process"
            title="A structured path from requirement to support."
          />
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {process.map((item, index) => (
            <Reveal key={item.step} delay={index * 90} direction="up">
              <li className="process-step card-lift relative h-full rounded-2xl border border-line bg-bg-card p-6">
                <span className="font-serif text-3xl text-accent/80">{item.step}</span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
