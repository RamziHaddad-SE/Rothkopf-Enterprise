"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ProjectModal } from "@/components/portfolio/ProjectModal";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="container-px py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects we're proud of"
          description="A glimpse into the products, platforms, and brands we've shipped for ambitious teams."
        />
        <ButtonLink
          href="/portfolio"
          variant="secondary"
          withArrow
          className="shrink-0"
        >
          View full portfolio
        </ButtonLink>
      </div>

      <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2">
        {featured.map((p) => (
          <StaggerItem key={p.slug}>
            <ProjectCard project={p} onSelect={setSelected} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
