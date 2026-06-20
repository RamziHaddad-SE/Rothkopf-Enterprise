import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-36 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-radial-faint" />
      <div className="absolute inset-x-0 top-0 h-[420px] bg-grid-fade opacity-60" />
      <div className="container-px relative pb-12 lg:pb-16">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl md:leading-[1.04]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-balance">
            {description}
          </p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
