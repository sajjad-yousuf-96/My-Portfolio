"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, FileDown } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "./Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/75 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-accent-soft text-xs font-semibold tracking-wide text-accent">
            {site.shortName}
          </span>
          <span className="hidden text-sm font-medium text-text sm:block">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link text-sm text-muted transition-colors hover:text-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.ctas.cv.href}
            className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-text"
          >
            <FileDown className="h-4 w-4" aria-hidden />
            {site.ctas.cv.label}
          </a>
          <a
            href={site.ctas.primary.href}
            className="btn-glow rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-on-accent"
          >
            {site.ctas.primary.label}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-text lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-bg lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-2.5 text-sm text-text"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.ctas.cv.href}
              className="rounded-lg px-2 py-2.5 text-sm text-muted"
              onClick={() => setOpen(false)}
            >
              {site.ctas.cv.label}
            </a>
            <a
              href={site.ctas.primary.href}
              className="mt-2 rounded-full bg-accent px-4 py-2.5 text-center text-sm font-medium text-on-accent"
              onClick={() => setOpen(false)}
            >
              {site.ctas.primary.label}
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
