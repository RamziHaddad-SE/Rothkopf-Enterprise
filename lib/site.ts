export const siteConfig = {
  name: "Rothkopf Enterprise",
  shortName: "Rothkopf",
  tagline: "Transforming Ideas Into Digital Success",
  description:
    "Rothkopf Enterprise is a premium digital agency crafting custom websites, mobile applications, branding, and growth solutions for ambitious businesses.",
  url: "https://rothkopf.example.com",
  email: "hello@rothkopf.com",
  phone: "+1 (954) 867-6588",
  address: {
    line1: "Miami, Florida",
    line2: "United States",
    map: "https://maps.app.goo.gl/a6vaUR1QU53ATHjq8",
  },
  hours: "Mon–Fri · 9:00 AM – 6:00 PM ET",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
] as const;

export const socials = [
  { label: "X / Twitter", href: "https://x.com", icon: "Twitter" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { label: "Dribbble", href: "https://dribbble.com", icon: "Dribbble" },
  { label: "GitHub", href: "https://github.com", icon: "Github" },
] as const;
