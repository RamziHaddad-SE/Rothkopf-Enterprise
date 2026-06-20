import { whyChooseUs, processSteps } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem, Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-surface/30" />
      <div className="container-px">
        <SectionHeading
          align="center"
          eyebrow="Why choose us"
          title="The difference is in the details"
          description="Anyone can build a website. We build advantages — with the craft, speed, and partnership that turn projects into outcomes."
          className="mx-auto"
        />

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group h-full rounded-3xl border border-line/10 bg-bg/40 p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-line/25">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                  <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Process strip */}
        <Reveal className="mt-16" delay={0.1}>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line/10 bg-line/10 md:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.number} className="bg-bg/50 p-7">
                <span className="font-display text-sm font-semibold text-primary">
                  {step.number}
                </span>
                <h4 className="mt-3 font-display text-base font-semibold tracking-tight">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
