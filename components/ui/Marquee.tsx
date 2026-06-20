import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
}

/**
 * Pure-CSS infinite marquee. The track is duplicated and translated -50% so the
 * loop is seamless. Pauses on hover for a touch of interactivity.
 */
export function Marquee({ items, className }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className={cn("mask-fade-x group/marquee overflow-hidden", className)}>
      <div className="flex w-max animate-marquee items-center gap-12 group-hover/marquee:[animation-play-state:paused] sm:gap-16">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="select-none whitespace-nowrap font-display text-xl font-medium tracking-tight text-muted/70 transition-colors duration-300 hover:text-foreground sm:text-2xl"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
