import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-foreground text-bg transition-transform duration-300 ease-premium group-hover:rotate-[8deg]">
        <span className="font-display text-lg font-bold leading-none">R</span>
        <span className="absolute inset-0 bg-accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute font-display text-lg font-bold leading-none text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          R
        </span>
      </span>
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-semibold tracking-tight">
            Rothkopf
          </span>
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-muted">
            Enterprise
          </span>
        </span>
      )}
    </Link>
  );
}
