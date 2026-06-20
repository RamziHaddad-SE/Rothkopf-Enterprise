import {
  Code2,
  Smartphone,
  Palette,
  Megaphone,
  Search,
  Briefcase,
  Cpu,
  Rocket,
  ShieldCheck,
  Sparkles,
  Gauge,
  Users,
  LineChart,
  Layers,
  Globe,
  Headphones,
  Twitter,
  Linkedin,
  Instagram,
  Dribbble,
  Github,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Palette,
  Megaphone,
  Search,
  Briefcase,
  Cpu,
  Rocket,
  ShieldCheck,
  Sparkles,
  Gauge,
  Users,
  LineChart,
  Layers,
  Globe,
  Headphones,
  Twitter,
  Linkedin,
  Instagram,
  Dribbble,
  Github,
};

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 1.6 }: IconProps) {
  const Cmp = map[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
