import type { Metadata } from "next";
import { Target, Eye } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Counter } from "@/components/ui/Counter";
import { Timeline } from "@/components/about/Timeline";
import { TeamGrid } from "@/components/about/TeamGrid";
import { coreValues, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, people, and principles behind Rothkopf Enterprise — a premium digital agency built on craft, partnership, and measurable outcomes.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            We craft digital experiences that move{" "}
            <span className="text-gradient">businesses forward</span>
          </>
        }
        description="Rothkopf Enterprise is a senior-led digital agency. For over a decade we've partnered with ambitious teams to design, build, and grow products people love."
      />

      {/* Story + Founder */}
      <section className="container-px py-12 lg:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Built on a simple, stubborn belief"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <Reveal>
                <p>
                  In 2013, Daniel Rothkopf left a senior role at a global studio
                  with one conviction: digital work should feel as premium as the
                  brands it represents. Too often, great companies were let down
                  by slow, generic, forgettable digital experiences.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  What started as a one-person studio grew — deliberately — into a
                  tight team of senior designers, engineers, and strategists. We
                  never chased headcount. We chased craft, and the kind of
                  outcomes that keep clients with us for years.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Today, Rothkopf Enterprise has delivered 240+ projects across
                  four continents — and we still treat every launch like it's our
                  own company on the line.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Founder card + stats */}
          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-surface/40 p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative flex items-center gap-4">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 font-display text-xl font-bold text-white">
                  DR
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">
                    Daniel Rothkopf
                  </p>
                  <p className="text-sm text-primary">Founder & Creative Director</p>
                </div>
              </div>
              <blockquote className="relative mt-6 font-display text-lg font-medium leading-relaxed tracking-tight text-balance">
                “We measure ourselves by one thing: would we be proud to put our
                name on it? If the answer isn't an immediate yes, it isn't done.”
              </blockquote>

              <div className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10">
                {stats.slice(0, 4).map((s) => (
                  <div key={s.label} className="bg-bg/50 p-5 text-center">
                    <p className="font-display text-2xl font-semibold">
                      <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                    </p>
                    <p className="mt-1 text-xs text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-px py-12 lg:py-20">
        <StaggerGroup className="grid gap-4 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-3xl border border-line/10 bg-surface/40 p-8 lg:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                <Target className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                Our mission
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                To help ambitious businesses win online — pairing world-class
                design with engineering rigour to create digital experiences that
                are fast, beautiful, and built to convert.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-3xl border border-line/10 bg-surface/40 p-8 lg:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-gradient text-white shadow-glow">
                <Eye className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                Our vision
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                A world where every great company is matched by an equally great
                digital presence — where quality, speed, and trust are the
                standard, not the exception.
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Core values */}
      <section className="container-px py-12 lg:py-20">
        <SectionHeading
          align="center"
          eyebrow="What we stand for"
          title="Core values that guide every decision"
          description="These aren't poster slogans. They're the operating principles behind how we hire, how we work, and how we treat your project."
          className="mx-auto"
        />
        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value) => (
            <StaggerItem key={value.title}>
              <div className="h-full rounded-3xl border border-line/10 bg-surface/40 p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-line/25">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line/10 bg-bg/50 text-primary">
                  <Icon name={value.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold tracking-tight">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Team */}
      <section className="container-px py-12 lg:py-20">
        <SectionHeading
          eyebrow="Meet the team"
          title="Senior talent, end to end"
          description="No junior hand-offs. The people you meet are the people who do the work — and they're among the best in their craft."
        />
        <TeamGrid />
      </section>

      {/* Timeline */}
      <section className="container-px py-12 lg:py-20">
        <SectionHeading
          align="center"
          eyebrow="Our journey"
          title="A decade of deliberate growth"
          description="From a one-person studio to a globally trusted agency — milestone by milestone."
          className="mx-auto"
        />
        <Timeline />
      </section>

      <CTASection
        eyebrow="Work with us"
        title="Let's write the next chapter together"
        description="Have a project in mind? We'd love to hear about it. Book a free consultation and let's explore what we could build."
      />
    </>
  );
}
