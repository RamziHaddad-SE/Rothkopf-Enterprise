import { Linkedin, Twitter } from "lucide-react";
import { team } from "@/lib/data";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function TeamGrid() {
  return (
    <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <StaggerItem key={member.name}>
          <div className="group relative h-full overflow-hidden rounded-3xl border border-line/10 bg-surface/40 p-6 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-line/25">
            <div className="flex items-center gap-4">
              <span
                className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${member.gradient} font-display text-xl font-bold text-white shadow-lg`}
              >
                {member.initials}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {member.name}
                </h3>
                <p className="text-sm text-primary">{member.role}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              {member.bio}
            </p>
            <div className="mt-5 flex gap-2 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line/15 text-muted transition-colors hover:text-foreground">
                <Linkedin className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line/15 text-muted transition-colors hover:text-foreground">
                <Twitter className="h-4 w-4" strokeWidth={1.7} />
              </span>
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
