import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-[#05070e]">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-text">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{site.title}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">{site.closingStatement}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Navigate</p>
          <ul className="mt-4 space-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-text/90 hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Connect</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.contact.email}`} className="text-text/90 hover:text-accent">
                Email
              </a>
            </li>
            <li>
              <a href={site.contact.linkedin} className="text-text/90 hover:text-accent">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.contact.github} className="text-text/90 hover:text-accent">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.contact.whatsapp} className="text-text/90 hover:text-accent">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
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
