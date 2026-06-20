"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

/**
 * Demo-only newsletter signup. There is no backend — submitting simply shows a
 * success state after a short simulated delay.
 */
export function Newsletter({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status !== "idle") return;
    setStatus("loading");
    // Simulated request — no data leaves the browser.
    setTimeout(() => setStatus("done"), 800);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`flex items-center gap-2 rounded-full border border-line/15 bg-bg/50 p-1.5 backdrop-blur transition-colors focus-within:border-line/30 ${
          compact ? "" : "max-w-md"
        }`}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-label="Email address"
          disabled={status !== "idle"}
          className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={status !== "idle"}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-bg transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "done" ? (
              <motion.span
                key="done"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-1.5"
              >
                <Check className="h-4 w-4" /> Joined
              </motion.span>
            ) : status === "loading" ? (
              <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                …
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="inline-flex items-center gap-1.5"
              >
                Subscribe <ArrowRight className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
      <p className="mt-2.5 px-2 text-xs text-muted">
        {status === "done"
          ? "You're on the list — we'll be in touch with the good stuff."
          : "Insights on design, growth & technology. No spam, unsubscribe anytime."}
      </p>
    </form>
  );
}
