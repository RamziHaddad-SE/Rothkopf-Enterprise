import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Generates an elegant device mockup for a project from gradient classes only —
 * no external image assets required. Mobile App projects render in a phone
 * frame, Branding in a logo tile, everything else in a browser window.
 */
export function ProjectMockup({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const kind =
    project.category === "Mobile Apps"
      ? "phone"
      : project.category === "Branding"
        ? "brand"
        : "browser";

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-90",
          project.gradient,
        )}
      />
      <div className="absolute inset-0 bg-grid-fade opacity-40" />

      {kind === "browser" && <BrowserFrame project={project} />}
      {kind === "phone" && <PhoneFrame project={project} />}
      {kind === "brand" && <BrandTile project={project} />}
    </div>
  );
}

function BrowserFrame({ project }: { project: Project }) {
  return (
    <div className="relative z-10 w-[82%] translate-y-6 overflow-hidden rounded-t-xl border border-white/10 bg-bg/80 shadow-2xl backdrop-blur-md">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-3 h-3 w-1/2 rounded-full bg-white/10" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="h-3 w-2/3 rounded-full bg-white/25" />
        <div className="h-2 w-full rounded-full bg-white/10" />
        <div className="h-2 w-5/6 rounded-full bg-white/10" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-white/15" />
          <div className="h-10 rounded-lg bg-white/10" />
          <div className="h-10 rounded-lg bg-white/15" />
        </div>
      </div>
    </div>
  );
}

function PhoneFrame({ project }: { project: Project }) {
  return (
    <div className="relative z-10 w-[42%] translate-y-6 overflow-hidden rounded-[1.6rem] border-[5px] border-white/15 bg-bg/85 shadow-2xl backdrop-blur-md">
      <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/25" />
      <div className="space-y-2 p-3">
        <div className="h-2.5 w-1/2 rounded-full bg-white/25" />
        <div className="h-16 rounded-xl bg-white/15" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-9 rounded-lg bg-white/10" />
          <div className="h-9 rounded-lg bg-white/15" />
        </div>
        <div className="h-2 w-3/4 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

function BrandTile({ project }: { project: Project }) {
  return (
    <div className="relative z-10 grid h-24 w-24 place-items-center rounded-3xl border border-white/15 bg-bg/70 shadow-2xl backdrop-blur-md sm:h-28 sm:w-28">
      <span className="font-display text-3xl font-bold tracking-tight text-white">
        {project.client.charAt(0)}
      </span>
    </div>
  );
}
