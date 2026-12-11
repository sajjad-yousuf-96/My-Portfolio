import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 grid-fade" aria-hidden />
      <div
        className="orb -left-24 top-10 h-72 w-72 bg-[rgba(34,211,238,0.45)]"
        aria-hidden
      />
      <div
        className="orb right-[-4rem] top-32 h-80 w-80 bg-[rgba(8,145,178,0.28)]"
        style={{ animationDelay: "-7s" }}
        aria-hidden
      />

      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24 lg:gap-16 lg:py-28">
        <div className="hero-enter">
          <p className="text-sm font-medium tracking-wide text-accent">{site.name}</p>
          <p className="mt-3 text-sm text-muted">{site.title}</p>
          <h1 className="mt-6 max-w-xl font-serif text-4xl leading-[1.12] text-text sm:text-5xl lg:text-[3.4rem]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">{site.intro}</p>
          <p className="mt-4 text-sm text-muted">
            {site.experience} · {site.location}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.ctas.primary.href}
              className="btn-glow inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent"
            >
              {site.ctas.primary.label}
            </a>
            <a
              href={site.ctas.secondary.href}
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-medium text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
            >
              {site.ctas.secondary.label}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core technologies">
            {site.tags.map((tag) => (
              <li
                key={tag}
                className="tag-chip rounded-full border border-line bg-accent-soft/40 px-3 py-1 text-xs tracking-wide text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] md:max-w-none">
          <div className="absolute -inset-4 rounded-[1.8rem] bg-gradient-to-br from-accent/30 via-transparent to-violet/25 blur-2xl" />
          <div className="portrait-frame relative">
            <div className="portrait-shine relative overflow-hidden rounded-[1.4rem] border border-line bg-bg-elevated shadow-[0_24px_60px_rgba(8,145,178,0.22)]">
              <Image
                src={site.portrait.src}
                alt={site.portrait.alt}
                width={1024}
                height={935}
                priority
                className="aspect-[4/5] h-auto w-full object-cover object-[center_top]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f24]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-sm font-medium text-white">{site.name}</p>
                <p className="text-xs text-white/75">Odoo · Python · Automation</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
