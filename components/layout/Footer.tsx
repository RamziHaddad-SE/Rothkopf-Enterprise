import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, navLinks, socials } from "@/lib/site";
import { services } from "@/lib/data";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-line/10 bg-surface/30">
      <div className="container-px py-16 lg:py-20">
        {/* Newsletter band */}
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-line/10 bg-bg/40 p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-md">
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              Stay ahead of the curve.
            </h3>
            <p className="mt-2 text-sm text-muted">
              Join our newsletter for sharp takes on design, growth, and
              technology — written for ambitious teams.
            </p>
          </div>
          <Newsletter />
        </div>

        {/* Link grid */}
        <div className="mt-16 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line/15 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line/30 hover:text-foreground"
                >
                  <Icon name={s.icon} className="h-4 w-4" strokeWidth={1.7} />
                </Link>
              ))}
            </div>
          </div>

          <FooterCol title="Company">
            {navLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Services">
            {services.slice(0, 5).map((s) => (
              <FooterLink key={s.slug} href="/services">
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Get in touch">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
                {siteConfig.phone}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span>
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
              </span>
            </li>
          </FooterCol>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line/10 pt-8 text-sm text-muted sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Crafted with intent.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            <span className="hidden sm:inline">Demo concept — no live data.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
        {title}
      </h4>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-muted transition-colors duration-300 hover:text-foreground"
      >
        {children}
      </Link>
    </li>
  );
}
