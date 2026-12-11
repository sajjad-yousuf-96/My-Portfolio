import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 grid-fade" aria-hidden />
      <div
        className="orb -left-24 top-10 h-72 w-72 bg-[rgba(124,156,255,0.22)]"
        aria-hidden
      />
      <div
        className="orb right-[-4rem] top-32 h-80 w-80 bg-[rgba(139,124,255,0.16)]"
        style={{ animationDelay: "-7s" }}
        aria-hidden
      />

      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24 lg:py-28">
        <div>
          <p className="text-sm font-medium tracking-wide text-accent">{site.name}</p>
          <p className="mt-3 text-sm text-muted">{site.title}</p>
          <h1 className="mt-6 max-w-xl font-serif text-4xl leading-[1.12] text-text sm:text-5xl lg:text-[3.4rem]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">{site.intro}</p>
          <p className="mt-4 text-sm text-muted">{site.experience}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.ctas.primary.href}
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#07101f] transition-opacity hover:opacity-90"
            >
              {site.ctas.primary.label}
            </a>
            <a
              href={site.ctas.secondary.href}
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-text transition-colors hover:border-accent/50"
            >
              {site.ctas.secondary.label}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
            {site.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-accent-soft/40 px-3 py-1 text-xs tracking-wide text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rounded-[1.6rem] bg-gradient-to-br from-accent/25 via-transparent to-violet/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.4rem] border border-line bg-bg-elevated">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={640}
              height={800}
              priority
              className="h-auto w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b14] to-transparent p-5">
              <p className="text-sm font-medium">{site.name}</p>
              <p className="text-xs text-muted">Odoo · Python · Automation</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
