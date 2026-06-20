"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { cn } from "@/lib/utils";

/**
 * Interactive project card with a subtle 3D pointer-tilt and a hover overlay
 * revealing the project summary. Opens a detail modal via onSelect.
 */
export function ProjectCard({
  project,
  onSelect,
  className,
}: {
  project: Project;
  onSelect?: (p: Project) => void;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 6 });
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => onSelect?.(project)}
      className={cn(
        "group block w-full text-left [perspective:1200px]",
        className,
      )}
    >
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="relative overflow-hidden rounded-3xl border border-line/10 bg-surface/40 transition-[transform,border-color,box-shadow] duration-300 ease-premium [transform-style:preserve-3d] group-hover:border-line/25 group-hover:shadow-card"
      >
        {/* Cover */}
        <div className="relative aspect-[16/11] overflow-hidden">
          <ProjectMockup
            project={project}
            className="transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
          />
          {/* Category chip */}
          <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            {project.category}
          </span>
          {/* Hover overlay */}
          <div className="absolute inset-0 z-10 flex items-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <p className="text-sm leading-relaxed text-white/90">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center justify-between gap-4 p-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">
              {project.client} · {project.year}
            </p>
            <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight">
              {project.title}
            </h3>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line/15 text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-foreground group-hover:text-bg">
            <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
          </span>
        </div>
      </div>
    </button>
  );
}
