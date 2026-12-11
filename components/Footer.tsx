import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-white/80">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <Reveal direction="up">
          <div>
            <p className="text-sm font-semibold text-text">{site.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{site.title}</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">{site.closingStatement}</p>
          </div>
        </Reveal>
        <Reveal direction="up" delay={80}>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Navigate</p>
            <ul className="mt-4 space-y-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-soft inline-block text-sm text-text/90">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal direction="up" delay={140}>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Connect</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.contact.email}`} className="link-soft inline-block text-text/90">
                  Email
                </a>
              </li>
              <li>
                <a href={site.contact.linkedin} className="link-soft inline-block text-text/90">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.contact.github} className="link-soft inline-block text-text/90">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.contact.whatsapp} className="link-soft inline-block text-text/90">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Available for freelance, consulting and agency partnerships.</p>
        </Container>
      </div>
    </footer>
  );
}
