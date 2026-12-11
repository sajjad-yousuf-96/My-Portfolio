import { services } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ServiceIcon } from "./Icons";

export function Services() {
  return (
    <section id="expertise" className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Expertise"
            title="Services designed for operational systems."
            description="Focused engineering for ERP customization, integrations and automation — scoped to business outcomes, not tool checklists."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="group h-full rounded-2xl border border-line bg-bg-card p-6 transition-colors hover:border-accent/40">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-accent-soft">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="text-xs tracking-[0.18em] text-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-text">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
                <ul className="mt-5 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-text/85">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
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
