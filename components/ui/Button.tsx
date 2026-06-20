import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-premium focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.95rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-bg btn-ring hover:-translate-y-0.5 hover:shadow-glow",
  secondary:
    "border border-line/15 bg-surface/60 text-foreground backdrop-blur hover:-translate-y-0.5 hover:border-line/30 hover:bg-surface",
  ghost: "text-foreground hover:bg-surface/70",
};

function classesFor(variant: Variant, size: Size, className?: string) {
  return cn(base, sizes[size], variants[variant], className);
}

function Inner({
  children,
  withArrow,
}: {
  children: React.ReactNode;
  withArrow?: boolean;
}) {
  return (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
        />
      )}
    </>
  );
}

interface LinkButtonProps extends BaseProps {
  href: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  withArrow,
  className,
  children,
}: LinkButtonProps) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      className={classesFor(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <Inner withArrow={withArrow}>{children}</Inner>
    </Link>
  );
}

interface ButtonProps
  extends BaseProps,
    React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button({
  variant = "primary",
  size = "md",
  withArrow,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={classesFor(variant, size, className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  );
}
