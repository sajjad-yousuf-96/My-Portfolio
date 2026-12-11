"use client";

import { FormEvent, useState } from "react";
import { Code2, Globe, Mail, MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setStatus("error");
      setError("Please complete all fields.");
      return;
    }

    const provider = site.contact.form.provider;
    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    const formspree = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

    setStatus("sending");

    try {
      if (provider === "web3forms" && web3Key) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject,
            message,
          }),
        });
        if (!response.ok) throw new Error("Could not send the message.");
        form.reset();
        setStatus("sent");
        return;
      }

      if (provider === "formspree" && formspree) {
        const response = await fetch(formspree, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!response.ok) throw new Error("Could not send the message.");
        form.reset();
        setStatus("sent");
        return;
      }

      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const channels = [
    { label: "Email", href: `mailto:${site.contact.email}`, value: site.contact.email, icon: Mail },
    { label: "LinkedIn", href: site.contact.linkedin, value: "muhammad-sajjad-yousuf", icon: Globe },
    { label: "GitHub", href: site.contact.github, value: "sajjad-yousuf-96", icon: Code2 },
    { label: "WhatsApp", href: site.contact.whatsapp, value: site.contact.phone, icon: MessageCircle },
  ];

  return (
    <section id="contact" className="section-glow scroll-mt-24 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Have a Business Challenge? Let's Solve It."
            description="Project inquiries, freelance work, consulting and agency partnerships are welcome. Based in Karachi, working with local and international teams."
          />
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            {channels.map((channel, index) => (
              <Reveal key={channel.label} delay={index * 70} direction="left">
                <a
                  href={channel.href}
                  className="card-lift flex items-start gap-3 rounded-2xl border border-line bg-bg-card p-4"
                >
                  <channel.icon className="mt-0.5 h-5 w-5 text-accent" aria-hidden />
                  <span>
                    <span className="block text-sm font-medium text-text">{channel.label}</span>
                    <span className="mt-1 block text-sm text-muted">{channel.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal direction="right" delay={120}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-line bg-bg-card p-6 sm:p-8"
            noValidate
          >
            <p className="text-sm font-medium text-text">Project inquiry</p>
            <p className="mt-1 text-sm text-muted">
              Share the business challenge and I will follow up on next steps.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="text-muted">Name</span>
                <input
                  name="name"
                  autoComplete="name"
                  required
                  className="field-anim mt-1.5 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-text outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="text-muted">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="field-anim mt-1.5 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-text outline-none"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="text-muted">Subject</span>
              <input
                name="subject"
                required
                className="field-anim mt-1.5 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-text outline-none"
              />
            </label>
            <label className="mt-4 block text-sm">
              <span className="text-muted">Message</span>
              <textarea
                name="message"
                rows={5}
                required
                className="field-anim mt-1.5 w-full resize-y rounded-xl border border-line bg-bg px-3 py-2.5 text-text outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-glow mt-6 w-full rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send project inquiry"}
            </button>
            {status === "sent" ? (
              <p className="mt-3 text-sm text-accent" role="status">
                Thank you. If your mail client opened, send the message to complete the inquiry.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="mt-3 text-sm text-red-300" role="alert">
                {error}
              </p>
            ) : null}
          </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
