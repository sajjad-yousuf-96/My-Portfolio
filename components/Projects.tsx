import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-b border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects."
            description="Anonymized case studies describing the business challenge and technical approach. Client names and outcome metrics are omitted unless they can be disclosed."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 80}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <article className="card-lift flex h-full flex-col rounded-2xl border border-line bg-bg-card p-6 sm:p-7">
                <p className="text-xs uppercase tracking-[0.18em] text-accent">{project.industry}</p>
                <h3 className="mt-3 text-xl font-semibold text-text">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="font-medium text-text">Business challenge</dt>
                    <dd className="mt-1 leading-6 text-muted">{project.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text">Technical solution</dt>
                    <dd className="mt-1 leading-6 text-muted">{project.solution}</dd>
                  </div>
                </dl>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="tech-chip rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent transition-transform duration-300 hover:translate-x-1"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
