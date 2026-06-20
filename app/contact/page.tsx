import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig, socials } from "@/lib/site";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rothkopf Enterprise. Book a free consultation, send us a message, or find our office details and social channels.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's start a{" "}
            <span className="text-gradient">conversation</span>
          </>
        }
        description="Tell us about your project and we'll get back within one business day. Prefer to talk? Book a free 30-minute consultation — no strings attached."
      />

      <section className="container-px py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Form */}
          <Reveal>
            <ContactForm />
          </Reveal>

          {/* Info column */}
          <div className="space-y-4">
            {/* Schedule consultation */}
            <Reveal direction="left">
              <div className="relative overflow-hidden rounded-3xl border border-line/10 bg-surface/40 p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/20 blur-3xl" />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                  <CalendarCheck className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="relative mt-5 font-display text-xl font-semibold tracking-tight">
                  Schedule a consultation
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">
                  Grab a free 30-minute slot with a senior strategist. We'll
                  unpack your goals and outline how we'd approach them.
                </p>
                <Link
                  href={`mailto:${siteConfig.email}?subject=Consultation%20request`}
                  className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Book your slot
                </Link>
              </div>
            </Reveal>

            {/* Contact details */}
            <Reveal direction="left" delay={0.06}>
              <div className="rounded-3xl border border-line/10 bg-surface/40 p-7">
                <h3 className="font-display text-base font-semibold tracking-tight">
                  Contact information
                </h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
                      {siteConfig.email}
                    </a>
                  </InfoRow>
                  <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone">
                    <a
                      href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-foreground"
                    >
                      {siteConfig.phone}
                    </a>
                  </InfoRow>
                  <InfoRow icon={<MapPin className="h-5 w-5" />} label="Office">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </InfoRow>
                  <InfoRow icon={<Clock className="h-5 w-5" />} label="Hours">
                    {siteConfig.hours}
                  </InfoRow>
                </ul>

                <div className="mt-6 border-t border-line/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Follow us
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {socials.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line/30 hover:text-foreground"
                      >
                        <Icon name={s.icon} className="h-4 w-4" strokeWidth={1.7} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Faux map / office location */}
            <Reveal direction="left" delay={0.12}>
              <Link
                href={siteConfig.address.map}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-48 overflow-hidden rounded-3xl border border-line/10 bg-surface-2"
              >
                <div className="absolute inset-0 bg-grid-fade opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
                {/* Pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-accent-gradient ring-4 ring-bg" />
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 bg-bg/70 px-5 py-3.5 backdrop-blur">
                  <span className="text-sm font-medium">
                    {siteConfig.address.line1}
                  </span>
                  <span className="text-xs text-primary transition-transform duration-300 group-hover:translate-x-0.5">
                    Open in Maps →
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-px py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Quick answers before you reach out. Don't see yours? Just ask in the form — we respond fast."
          />
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line/10 bg-bg/50 text-primary">
        {icon}
      </span>
      <div className="pt-1">
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        <div className="mt-0.5 text-sm text-foreground/90">{children}</div>
      </div>
    </li>
  );
}
