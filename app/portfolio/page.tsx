import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work from Rothkopf Enterprise — websites, mobile apps, branding, marketing, and enterprise platforms with real, measurable results.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Work that speaks for{" "}
            <span className="text-gradient">itself</span>
          </>
        }
        description="Explore a selection of the products, platforms, and brands we've shipped. Filter by category, then tap any project for the full story."
      >
        <Reveal delay={0.18} className="mt-12">
          <div className="grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-bg/50 p-5 text-center">
                <p className="font-display text-2xl font-semibold">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </PageHero>

      <section className="container-px py-12 lg:py-16">
        <PortfolioGallery />
      </section>

      <CTASection
        eyebrow="Your project next"
        title="Imagine your project in this lineup"
        description="Every project here started with a conversation. Let's start yours — book a free consultation today."
      />
    </>
  );
}
