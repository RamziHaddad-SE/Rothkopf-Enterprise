"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send, Loader2 } from "lucide-react";
import { services } from "@/lib/data";

const budgets = ["$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];

/**
 * Demo-only contact form. NO backend / database — submitting runs a short
 * simulated delay and then shows a success state. Nothing is sent anywhere.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1100);
  };

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-line/10 bg-surface/40 p-10 text-center"
      >
        <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-gradient text-white shadow-glow">
          <Check className="h-8 w-8" strokeWidth={2.4} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
          Message sent — thank you!
        </h3>
        <p className="mt-3 max-w-sm text-muted">
          This is a demo concept, so nothing was actually sent. In production
          we'd reply within one business day to schedule your consultation.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-line/10 bg-surface/40 p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" required placeholder="Jane Cooper" className={inputCls} />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@company.com"
            className={inputCls}
          />
        </Field>
        <Field label="Company" htmlFor="company">
          <input id="company" name="company" placeholder="Acme Inc." className={inputCls} />
        </Field>
        <Field label="Budget" htmlFor="budget">
          <select id="budget" name="budget" className={inputCls} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="What do you need?" htmlFor="service">
          <select id="service" name="service" className={inputCls} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multiple / Not sure">Multiple / Not sure</option>
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project details" htmlFor="message">
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your goals, timeline, and anything else we should know…"
            className={`${inputCls} resize-none`}
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-[0.95rem] font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:opacity-70 sm:w-auto"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "sending" ? (
            <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </motion.span>
          ) : (
            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2">
              Send message <Send className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <p className="mt-3 text-xs text-muted">
        Demo concept — this form doesn't submit to any server.
      </p>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-line/15 bg-bg/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
