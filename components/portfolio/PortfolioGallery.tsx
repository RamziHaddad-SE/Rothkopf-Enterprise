"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, LayoutGroup } from "framer-motion";
import {
  projects,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

export function PortfolioGallery() {
  const [active, setActive] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active],
  );

  return (
    <div>
      {/* Filter bar */}
      <LayoutGroup>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const isActive = active === f;
            const count =
              f === "All"
                ? projects.length
                : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                  isActive
                    ? "border-transparent text-bg"
                    : "border-line/15 text-muted hover:border-line/30 hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {f}
                <span className={cn("ml-1.5 text-xs", isActive ? "text-bg/60" : "text-muted/60")}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Grid */}
      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} onSelect={setSelected} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="mt-16 text-center text-muted">
          No projects in this category yet.
        </p>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
