import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function CTASection({
  eyebrow = "Let's build something",
  title = "Ready to transform your idea into digital success?",
  description = "Book a free consultation. We'll discuss your goals and show you exactly how we'd bring them to life — no obligation, no jargon.",
}: CTASectionProps) {
  return (
    <section className="container-px py-20 lg:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-surface/40 px-6 py-16 text-center sm:px-12 lg:py-24">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0 bg-radial-faint" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />
          <div className="absolute inset-0 bg-grid-fade opacity-[0.25]" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-bg/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-gradient" />
              {eyebrow}
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.05]">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted text-balance sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" withArrow>
                Schedule consultation
              </ButtonLink>
              <ButtonLink href="/portfolio" size="lg" variant="secondary">
                View our work
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
