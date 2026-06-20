import { timeline } from "@/lib/data";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function Timeline() {
  return (
    <StaggerGroup className="relative mt-14">
      {/* Vertical spine */}
      <span className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary/60 via-line/20 to-transparent md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-10 md:space-y-0">
        {timeline.map((entry, i) => (
          <StaggerItem key={entry.year}>
            <div
              className={`relative pl-10 md:grid md:grid-cols-2 md:gap-12 md:pl-0 md:py-8 ${
                i % 2 === 0 ? "" : "md:[direction:rtl]"
              }`}
            >
              {/* Node */}
              <span className="absolute left-0 top-1.5 z-10 grid h-3.5 w-3.5 place-items-center rounded-full bg-accent-gradient ring-4 ring-bg md:left-1/2 md:-translate-x-1/2" />

              <div
                className={`md:[direction:ltr] ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"
                }`}
              >
                <span className="font-display text-sm font-semibold text-primary">
                  {entry.year}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </div>
    </StaggerGroup>
  );
}
