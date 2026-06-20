import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function ServicesPreview() {
  return (
    <section className="container-px py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="What we do"
          title="Featured services built for impact"
          description="A full-stack agency under one roof — strategy, design, engineering, and growth working in concert."
        />
        <ButtonLink
          href="/services"
          variant="secondary"
          withArrow
          className="shrink-0"
        >
          All services
        </ButtonLink>
      </div>

      <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <StaggerItem
            key={s.slug}
            className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
          >
            <Link
              href="/services"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/10 bg-surface/40 p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-line/25 hover:bg-surface/70"
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/10 bg-bg/50 text-foreground transition-colors duration-500 group-hover:text-primary">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>

              <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                {s.tagline}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {s.deliverables.slice(0, 3).map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-line/10 bg-bg/40 px-2.5 py-1 text-[0.7rem] text-muted"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
