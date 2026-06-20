import { stats } from "@/lib/data";
import { Counter } from "@/components/ui/Counter";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section className="container-px py-12 lg:py-16">
      <StaggerGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line/10 bg-line/10 lg:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="h-full bg-surface/40 p-7 text-center sm:p-9">
              <p className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                <Counter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
