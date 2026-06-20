"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count],
  );

  // Auto-advance
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 6000);
    return () => clearInterval(t);
  }, [count, reduce]);

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-surface/30" />
      <div className="container-px">
        <SectionHeading
          align="center"
          eyebrow="Client stories"
          title="Loved by the teams we partner with"
          description="Don't take our word for it — here's what leaders say after working with Rothkopf Enterprise."
          className="mx-auto"
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-bg/50 px-6 py-12 text-center sm:px-12 sm:py-16">
            <Quote className="mx-auto h-10 w-10 text-primary/40" />
            <div className="relative mt-6 min-h-[180px] sm:min-h-[160px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: reduce ? 0 : dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : dir * -40 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-display text-xl font-medium leading-relaxed tracking-tight text-balance sm:text-2xl">
                    “{active.quote}”
                  </p>
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-accent-gradient text-sm font-semibold text-white">
                      {active.initials}
                    </span>
                    <div className="text-left">
                      <p className="text-sm font-semibold">{active.name}</p>
                      <p className="text-xs text-muted">
                        {active.role}, {active.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/15 text-foreground transition-colors hover:bg-surface"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index
                      ? "w-6 bg-accent-gradient"
                      : "w-1.5 bg-muted/40 hover:bg-muted",
                  )}
                />
              ))}
            </div>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/15 text-foreground transition-colors hover:bg-surface"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
