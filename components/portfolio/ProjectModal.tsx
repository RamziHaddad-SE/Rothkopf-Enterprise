"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { ButtonLink } from "@/components/ui/Button";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (project) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-4 sm:p-6 lg:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="fixed inset-0 bg-bg/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-line/15 bg-surface shadow-card"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-line/15 bg-bg/60 text-foreground backdrop-blur transition-colors hover:bg-bg"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full">
              <ProjectMockup project={project} />
            </div>

            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-line/15 px-3 py-1 text-muted">
                  {project.category}
                </span>
                <span className="rounded-full border border-line/15 px-3 py-1 text-muted">
                  {project.client}
                </span>
                <span className="rounded-full border border-line/15 px-3 py-1 text-muted">
                  {project.year}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                {project.overview}
              </p>

              {/* Results */}
              <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line/10 bg-line/10">
                {project.results.map((r) => (
                  <div key={r.label} className="bg-bg/50 p-4 text-center">
                    <p className="font-display text-xl font-semibold text-primary sm:text-2xl">
                      {r.value}
                    </p>
                    <p className="mt-1 text-[0.7rem] text-muted">{r.label}</p>
                  </div>
                ))}
              </div>

              {/* Detail blocks */}
              <div className="mt-7 space-y-5">
                <DetailBlock label="Challenge" text={project.challenge} />
                <DetailBlock label="Solution" text={project.solution} />
              </div>

              {/* Tech */}
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line/10 bg-bg/40 px-3 py-1.5 text-sm text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact" withArrow>
                  Start a project like this
                </ButtonLink>
                <ButtonLink href="/portfolio" variant="secondary">
                  See more work
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-2xl border border-line/10 bg-bg/40 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}
