import { Check } from "lucide-react";
import type { Service } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ServiceDetail({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const flipped = index % 2 === 1;

  return (
    <div
      id={service.slug}
      className="scroll-mt-28 border-t border-line/10 py-16 first:border-t-0 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Copy */}
        <Reveal className={cn(flipped && "lg:order-2")}>
          <div>
            <span className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                <Icon name={service.icon} className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <span className="font-display text-sm font-medium text-muted">
                Service {String(index + 1).padStart(2, "0")}
              </span>
            </span>

            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {service.title}
            </h2>
            <p className="mt-3 text-lg font-medium text-primary">
              {service.tagline}
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              {service.description}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <ButtonLink href="/contact" withArrow>
                Get started with {service.title.split(" ")[0]}
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        {/* Process + deliverables card */}
        <Reveal direction={flipped ? "right" : "left"} className={cn(flipped && "lg:order-1")}>
          <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-surface/40 p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-primary/15 blur-3xl" />
            <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              How we deliver
            </p>

            <ol className="relative mt-6 space-y-5">
              {service.process.map((p, i) => (
                <li key={p.step} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line/15 font-display text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <div className="pt-0.5">
                    <p className="font-display text-base font-semibold tracking-tight">
                      {p.step}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">
                      {p.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="relative mt-8 border-t border-line/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                You receive
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-line/10 bg-bg/40 px-3 py-1.5 text-sm text-foreground"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
