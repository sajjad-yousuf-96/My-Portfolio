import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects, site } from "@/content/site";
import { Container } from "@/components/Container";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main id="main" className="border-b border-line py-16 md:py-24">
      <Container className="max-w-3xl">
        <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All projects
        </Link>
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-accent">{project.industry}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-text sm:text-5xl">{project.title}</h1>
        <p className="mt-5 text-lg leading-8 text-muted">{project.summary}</p>

        <section className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-text">
            Business challenge
          </h2>
          <p className="mt-3 leading-7 text-muted">{project.challenge}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-text">
            Technical solution
          </h2>
          <p className="mt-3 leading-7 text-muted">{project.solution}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-text">
            Technologies used
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 rounded-2xl border border-line bg-bg-card p-5 text-sm leading-6 text-muted">
          This case study is anonymized. Client names, testimonials and performance statistics are
          not listed unless they can be disclosed.
        </p>

        <a
          href="/#contact"
          className="mt-8 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#07101f]"
        >
          Discuss a similar project
        </a>
      </Container>
    </main>
  );
}
