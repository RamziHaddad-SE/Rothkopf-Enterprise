import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { services, faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile apps, branding, digital marketing, SEO, consulting, and technology solutions — full-stack digital expertise from Rothkopf Enterprise.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Everything you need to{" "}
            <span className="text-gradient">win online</span>
          </>
        }
        description="From the first wireframe to the last growth experiment, we offer a complete suite of services — delivered by senior specialists under one roof."
      >
        {/* Quick-jump chips */}
        <Reveal delay={0.18} className="mt-10">
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/40 px-4 py-2 text-sm text-muted backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-line/30 hover:text-foreground"
              >
                <Icon name={s.icon} className="h-4 w-4" />
                {s.title}
              </Link>
            ))}
          </div>
        </Reveal>
      </PageHero>

      {/* Detailed services */}
      <section className="container-px py-8 lg:py-12">
        {services.map((service, i) => (
          <ServiceDetail key={service.slug} service={service} index={i} />
        ))}
      </section>

      {/* FAQ */}
      <section className="container-px py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Answers to the questions we hear most"
            description="Still curious? Reach out — we're happy to talk specifics about your project, timeline, and budget."
          />
          <Accordion items={faqs} />
        </div>
      </section>

      <CTASection
        eyebrow="Start a project"
        title="Not sure which service you need?"
        description="Tell us about your goals and we'll recommend the right path — often a blend of a few services working together."
      />
    </>
  );
}
