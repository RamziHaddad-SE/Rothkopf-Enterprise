"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star, ArrowUpRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { stats } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };

  return (
    <section className="relative overflow-hidden pt-36 lg:pt-44">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[640px] bg-grid-fade opacity-70" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-[130px]" />
        <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />
      </div>

      <div className="container-px relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={item} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
              Premium digital agency · 240+ launches delivered
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-balance sm:text-6xl md:text-7xl"
          >
            Transforming Ideas Into{" "}
            <span className="relative whitespace-nowrap">
              <span className="text-gradient">Digital Success</span>
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-primary/40"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 9C60 3 120 3 150 5C180 7 240 7 298 3"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted text-balance sm:text-xl"
          >
            Custom websites, mobile applications, branding, and growth solutions
            for ambitious businesses ready to lead their market.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="/portfolio" size="lg" withArrow>
              View our work
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Schedule consultation
            </ButtonLink>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center justify-center gap-3 text-sm text-muted"
          >
            <div className="flex -space-x-2">
              {["from-blue-500 to-cyan-400", "from-indigo-500 to-blue-400", "from-cyan-500 to-teal-400", "from-sky-500 to-blue-400"].map(
                (g, i) => (
                  <span
                    key={i}
                    className={`h-7 w-7 rounded-full border-2 border-bg bg-gradient-to-br ${g}`}
                  />
                ),
              )}
            </div>
            <span className="flex items-center gap-1">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-primary text-primary"
                  />
                ))}
              </span>
              <span className="ml-1">Rated 4.9/5 by 120+ clients</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Floating dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="glass overflow-hidden rounded-t-3xl border border-line/10 shadow-card">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-line/10 px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-muted/30" />
              <span className="h-3 w-3 rounded-full bg-muted/30" />
              <span className="h-3 w-3 rounded-full bg-muted/30" />
              <span className="mx-auto hidden rounded-md bg-bg/50 px-3 py-1 text-xs text-muted sm:block">
                rothkopf.com/dashboard
              </span>
            </div>
            {/* Faux dashboard */}
            <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-7">
              {stats.slice(0, 3).map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line/10 bg-bg/40 p-5"
                >
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                    {s.prefix}
                    {s.value}
                    {s.suffix}
                  </p>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line/10">
                    <div className="h-full w-3/4 rounded-full bg-accent-gradient" />
                  </div>
                </div>
              ))}
              <div className="rounded-2xl border border-line/10 bg-bg/40 p-5 sm:col-span-3">
                <div className="flex items-end justify-between gap-1.5">
                  {[40, 65, 52, 78, 60, 92, 70, 100, 84, 96, 88, 110].map(
                    (h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h * 0.7}px` }}
                        className="w-full rounded-t-md bg-accent-gradient opacity-80"
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          {!reduce && (
            <>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -left-4 top-1/4 hidden rounded-2xl border border-line/10 px-4 py-3 shadow-card sm:block"
              >
                <p className="text-xs text-muted">Conversion</p>
                <p className="font-display text-lg font-semibold text-primary">
                  +38%
                </p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -right-4 top-1/3 hidden rounded-2xl border border-line/10 px-4 py-3 shadow-card sm:flex sm:items-center sm:gap-2"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent-gradient text-white">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-xs text-muted">Lighthouse</p>
                  <p className="font-display text-lg font-semibold">99</p>
                </div>
              </motion.div>
            </>
          )}

          {/* Fade into page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
