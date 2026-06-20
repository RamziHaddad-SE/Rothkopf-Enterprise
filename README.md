# Rothkopf Enterprise — Premium Agency Website Concept

A high-end, multi-page digital agency website concept built to **demonstrate**
design quality, motion, responsiveness, and conversion-focused layouts.

> **Demo concept only.** There is **no database and no backend**. All content is
> static (see [`lib/data.ts`](lib/data.ts)), and the contact / newsletter forms
> simulate submission client-side — nothing is sent anywhere.

## ✨ Highlights

- **Design system** — monochrome luxury base + blue→cyan accent, dark-first with
  a light/dark toggle. Tokens live in [`app/globals.css`](app/globals.css).
- **5 pages** — Home, About, Services, Portfolio, Contact.
- **Motion** — scroll-triggered reveals, animated counters, page transitions,
  marquee, testimonial carousel, interactive tilt cards, glow effects.
- **Portfolio** — category filtering with animated layout + project detail modal.
- **Conversion** — clear CTAs, social proof, stats, FAQ, newsletter, sticky nav.
- **Polish** — sticky glass navbar, animated mobile menu, scroll progress bar,
  back-to-top button, custom 404, custom favicon.
- **Accessibility** — semantic HTML, skip link, focus styles, `aria` labels,
  `prefers-reduced-motion` support.
- **SEO** — per-page metadata, Open Graph/Twitter tags, `sitemap.xml`, `robots.txt`.

## 🧱 Tech Stack

| Layer      | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | Next.js 15 (App Router)                 |
| Language   | TypeScript                              |
| Styling    | Tailwind CSS                            |
| Animation  | Framer Motion                           |
| Theming    | next-themes (class strategy)            |
| Icons      | lucide-react                            |
| Fonts      | Sora (display) + Inter (body), via next/font |

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## 📁 Project Structure

```
app/                 # App Router pages, layout, template (page transitions), SEO routes
  page.tsx           # Home
  about/             # About
  services/          # Services
  portfolio/         # Portfolio
  contact/           # Contact
components/
  layout/            # Navbar, Footer, ThemeProvider/Toggle, BackToTop, ScrollProgress…
  ui/                # Button, Reveal, Counter, Accordion, Marquee, mockups, icons…
  sections/          # Shared PageHero + CTA
  home/ about/ services/ portfolio/ contact/   # Page-specific sections
lib/
  data.ts            # All static content (services, projects, testimonials, team…)
  site.ts            # Site config, nav, socials
  utils.ts           # className helper
```

## 🎨 Customising

- **Colors / theme:** edit the CSS variables in
  [`app/globals.css`](app/globals.css) (`:root`, `.dark`, `.light`).
- **Content:** everything is in [`lib/data.ts`](lib/data.ts) and
  [`lib/site.ts`](lib/site.ts) — no code changes needed to swap copy, services,
  or projects.
- **Project mockups** are generated from gradient classes
  ([`components/ui/ProjectMockup.tsx`](components/ui/ProjectMockup.tsx)), so no
  image assets are required.

---

Crafted as a concept to show what a premium digital agency presence can feel
like. Swap in real content and assets to take it to production.
