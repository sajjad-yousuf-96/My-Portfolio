import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center px-5 py-24">
      <p className="text-sm tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 font-serif text-4xl text-text sm:text-5xl">This page is not available.</h1>
      <p className="mt-4 text-muted">
        The link may be incorrect, or the page may have moved. Return to the portfolio to continue.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent"
        >
          Back to home
        </Link>
        <Link
          href="/#contact"
          className="inline-flex justify-center rounded-full border border-line px-5 py-2.5 text-sm text-text"
        >
          {site.ctas.primary.label}
        </Link>
      </div>
    </main>
  );
}
