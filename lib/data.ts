/* ----------------------------------------------------------------------------
   Central content for the Rothkopf Enterprise demo site.
   Everything is static — there is NO database or backend. Icons are stored as
   string keys and resolved to components via components/ui/Icon.tsx.
---------------------------------------------------------------------------- */

export type IconName =
  | "Code2"
  | "Smartphone"
  | "Palette"
  | "Megaphone"
  | "Search"
  | "Briefcase"
  | "Cpu"
  | "Rocket"
  | "ShieldCheck"
  | "Sparkles"
  | "Gauge"
  | "Users"
  | "LineChart"
  | "Layers"
  | "Globe"
  | "Headphones";

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export const stats: Stat[] = [
  { label: "Projects delivered", value: 240, suffix: "+" },
  { label: "Client retention", value: 98, suffix: "%" },
  { label: "Revenue influenced", value: 120, prefix: "$", suffix: "M+" },
  { label: "Years of craft", value: 12, suffix: "" },
];

export const clients: string[] = [
  "Northwind",
  "Lumen",
  "Vertex",
  "Halcyon",
  "Monarch",
  "Aerolite",
  "Quanta",
  "Meridian",
];

export interface Service {
  slug: string;
  title: string;
  icon: IconName;
  tagline: string;
  description: string;
  benefits: string[];
  process: { step: string; detail: string }[];
  deliverables: string[];
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    icon: "Code2",
    tagline: "Sites that load fast and convert faster.",
    description:
      "We design and engineer high-performance websites and web apps with modern frameworks — pixel-perfect, accessible, and built to scale with your business.",
    benefits: [
      "Sub-second load times & 95+ Lighthouse scores",
      "Headless CMS so your team ships content freely",
      "Type-safe, maintainable component architecture",
      "Conversion-optimised, analytics-ready pages",
    ],
    process: [
      { step: "Discover", detail: "Audit goals, users, and technical constraints." },
      { step: "Architect", detail: "Define the stack, design system, and data model." },
      { step: "Build", detail: "Engineer in tested, reusable components." },
      { step: "Launch", detail: "Optimise, QA across devices, and ship with monitoring." },
    ],
    deliverables: ["Design system", "Production codebase", "CMS integration", "Performance report"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "Smartphone",
    tagline: "Native-feeling apps for iOS & Android.",
    description:
      "From MVP to scale, we craft cross-platform mobile experiences with fluid motion, offline-first data, and the polish users expect from a flagship app.",
    benefits: [
      "Single codebase for iOS and Android",
      "60fps animations and gesture-rich UX",
      "Secure auth, payments, and push notifications",
      "App Store & Play Store launch support",
    ],
    process: [
      { step: "Define", detail: "Map flows, screens, and the core value loop." },
      { step: "Prototype", detail: "Interactive prototype validated with real users." },
      { step: "Develop", detail: "Build features behind a robust, testable foundation." },
      { step: "Release", detail: "Beta, store submission, and post-launch iteration." },
    ],
    deliverables: ["Interactive prototype", "iOS + Android builds", "Backend integration", "Store assets"],
  },
  {
    slug: "branding-identity",
    title: "Branding & Identity",
    icon: "Palette",
    tagline: "Identities people remember and trust.",
    description:
      "We craft distinctive brand systems — logo, typography, color, voice, and guidelines — that make your business instantly recognisable across every touchpoint.",
    benefits: [
      "Strategic positioning and messaging",
      "Versatile logo suite and visual language",
      "Comprehensive brand guidelines",
      "Ready-to-use templates and assets",
    ],
    process: [
      { step: "Research", detail: "Market, audience, and competitive landscape." },
      { step: "Strategy", detail: "Positioning, narrative, and brand pillars." },
      { step: "Design", detail: "Identity system across all primary touchpoints." },
      { step: "Deliver", detail: "Guidelines and asset library your team can run with." },
    ],
    deliverables: ["Logo suite", "Brand guidelines", "Color & type system", "Social toolkit"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "Megaphone",
    tagline: "Campaigns engineered for measurable growth.",
    description:
      "Full-funnel performance marketing — paid media, lifecycle, and content — backed by analytics that tie every dollar spent to revenue earned.",
    benefits: [
      "Data-driven paid acquisition across channels",
      "Lifecycle email & automation flows",
      "Creative testing and conversion optimisation",
      "Transparent dashboards and reporting",
    ],
    process: [
      { step: "Audit", detail: "Baseline metrics, funnels, and opportunities." },
      { step: "Plan", detail: "Channel mix, budget, and KPI targets." },
      { step: "Execute", detail: "Launch, monitor, and iterate on creative." },
      { step: "Scale", detail: "Double down on what compounds returns." },
    ],
    deliverables: ["Growth strategy", "Campaign assets", "Automation flows", "Live dashboard"],
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    icon: "Search",
    tagline: "Be found by the right people, organically.",
    description:
      "Technical, on-page, and content SEO that earns durable rankings — turning search into a predictable, compounding channel for qualified traffic.",
    benefits: [
      "Technical audits and Core Web Vitals fixes",
      "Keyword and intent-mapped content strategy",
      "Authoritative link & digital PR",
      "Monthly ranking & traffic reporting",
    ],
    process: [
      { step: "Audit", detail: "Crawl, index, and content gap analysis." },
      { step: "Optimise", detail: "Fix technical issues and on-page signals." },
      { step: "Create", detail: "Publish content that targets real intent." },
      { step: "Grow", detail: "Build authority and track rankings over time." },
    ],
    deliverables: ["Technical audit", "Content roadmap", "On-page fixes", "Rank tracking"],
  },
  {
    slug: "business-consulting",
    title: "Business Consulting",
    icon: "Briefcase",
    tagline: "Strategy that turns vision into roadmap.",
    description:
      "We partner with leadership to clarify strategy, validate ideas, and prioritise the initiatives that move the needle — with the digital expertise to execute them.",
    benefits: [
      "Product and go-to-market strategy",
      "Digital transformation roadmaps",
      "Process and operations optimisation",
      "Fractional product leadership",
    ],
    process: [
      { step: "Listen", detail: "Deep-dive into goals, metrics, and constraints." },
      { step: "Diagnose", detail: "Identify the highest-leverage opportunities." },
      { step: "Roadmap", detail: "Sequenced, measurable plan of action." },
      { step: "Enable", detail: "Support execution and upskill your team." },
    ],
    deliverables: ["Strategy deck", "Opportunity map", "Phased roadmap", "KPI framework"],
  },
  {
    slug: "technology-solutions",
    title: "Technology Solutions",
    icon: "Cpu",
    tagline: "Custom platforms, automation & AI.",
    description:
      "We architect bespoke software — internal tools, integrations, automations, and AI features — that remove bottlenecks and unlock new capabilities.",
    benefits: [
      "Custom platforms & internal tooling",
      "API integrations and workflow automation",
      "AI features powered by modern models",
      "Cloud architecture built to scale securely",
    ],
    process: [
      { step: "Scope", detail: "Define systems, data, and success criteria." },
      { step: "Design", detail: "Architecture, security, and integration plan." },
      { step: "Engineer", detail: "Build, test, and document robust software." },
      { step: "Operate", detail: "Deploy, monitor, and continuously improve." },
    ],
    deliverables: ["Solution architecture", "Custom software", "Integrations", "Documentation"],
  },
];

export interface Differentiator {
  icon: IconName;
  title: string;
  description: string;
}

export const whyChooseUs: Differentiator[] = [
  {
    icon: "Sparkles",
    title: "Design that earns trust",
    description:
      "Every pixel is intentional. We obsess over typography, motion, and detail so your brand feels premium from the first scroll.",
  },
  {
    icon: "Gauge",
    title: "Engineered for performance",
    description:
      "Fast, accessible, and SEO-ready by default. Speed isn't a feature we add later — it's how we build from line one.",
  },
  {
    icon: "Users",
    title: "A true partner",
    description:
      "Senior talent, direct communication, no hand-offs to juniors. You work with the people who actually do the work.",
  },
  {
    icon: "LineChart",
    title: "Outcomes, not deliverables",
    description:
      "We measure success in your metrics — conversions, retention, revenue — not in the number of screens we shipped.",
  },
  {
    icon: "ShieldCheck",
    title: "Built to last",
    description:
      "Clean architecture and documentation mean your product stays maintainable long after launch day.",
  },
  {
    icon: "Rocket",
    title: "Momentum from day one",
    description:
      "A proven process and battle-tested systems let us move fast without ever cutting corners on quality.",
  },
];

export type ProjectCategory =
  | "Websites"
  | "Mobile Apps"
  | "Branding"
  | "Marketing"
  | "Enterprise Solutions";

export const projectCategories: ProjectCategory[] = [
  "Websites",
  "Mobile Apps",
  "Branding",
  "Marketing",
  "Enterprise Solutions",
];

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  technologies: string[];
  /** Tailwind gradient classes used for the generated cover mockup */
  gradient: string;
  accent: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "northwind-commerce",
    title: "Headless Commerce Platform",
    client: "Northwind",
    category: "Websites",
    year: "2025",
    summary: "A blazing-fast storefront that lifted conversion by 38%.",
    overview:
      "Northwind, a fast-growing home goods brand, had outgrown its legacy storefront. We rebuilt their entire commerce experience on a headless stack with a custom design system.",
    challenge:
      "The old site was slow, hard to update, and converting poorly on mobile. Content changes required a developer, and page speed was hurting both SEO and sales.",
    solution:
      "We delivered a headless storefront with a composable design system, instant search, and a CMS the marketing team controls. Performance budgets were enforced in CI.",
    results: [
      { label: "Conversion rate", value: "+38%" },
      { label: "Page load", value: "0.8s" },
      { label: "Organic traffic", value: "+62%" },
    ],
    technologies: ["Next.js", "TypeScript", "Shopify", "Tailwind", "Vercel"],
    gradient: "from-sky-500/30 via-blue-600/20 to-cyan-400/30",
    accent: "Storefront",
    featured: true,
  },
  {
    slug: "lumen-banking-app",
    title: "Lumen Mobile Banking",
    client: "Lumen",
    category: "Mobile Apps",
    year: "2025",
    summary: "A delightful, secure banking app rated 4.9 on the App Store.",
    overview:
      "Lumen wanted a challenger-bank experience that felt effortless. We designed and built a cross-platform app from MVP to public launch.",
    challenge:
      "Financial apps must balance airtight security with an experience that doesn't feel like a chore. The MVP needed to ship in under five months.",
    solution:
      "A gesture-rich, biometric-secured app with real-time transactions, budgeting insights, and motion that makes everyday banking feel premium.",
    results: [
      { label: "App Store rating", value: "4.9★" },
      { label: "Onboarding time", value: "-54%" },
      { label: "Daily active users", value: "180K" },
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "PostgreSQL", "Plaid"],
    gradient: "from-indigo-500/30 via-blue-600/20 to-sky-400/30",
    accent: "Fintech",
    featured: true,
  },
  {
    slug: "vertex-rebrand",
    title: "Vertex Brand Identity",
    client: "Vertex",
    category: "Branding",
    year: "2024",
    summary: "A complete rebrand that repositioned a B2B leader.",
    overview:
      "Vertex, a 15-year-old logistics company, needed to shed a dated image and speak to a new generation of enterprise buyers.",
    challenge:
      "The existing brand felt corporate and forgettable. Sales struggled to differentiate Vertex from cheaper competitors in pitches.",
    solution:
      "A confident new identity — wordmark, motion system, and messaging — paired with a sales toolkit that made the premium positioning obvious.",
    results: [
      { label: "Brand recall", value: "+71%" },
      { label: "Inbound leads", value: "+44%" },
      { label: "Win rate", value: "+19%" },
    ],
    technologies: ["Figma", "Illustrator", "After Effects", "Brand Strategy"],
    gradient: "from-cyan-400/30 via-teal-500/20 to-blue-500/30",
    accent: "Identity",
    featured: true,
  },
  {
    slug: "halcyon-growth",
    title: "Halcyon Growth Engine",
    client: "Halcyon",
    category: "Marketing",
    year: "2025",
    summary: "Full-funnel marketing that 3.2×'d qualified pipeline.",
    overview:
      "Halcyon, a B2B SaaS startup, had a great product but an unpredictable pipeline. We built a growth engine around content, paid, and lifecycle.",
    challenge:
      "Customer acquisition cost was rising and lead quality was inconsistent. The team lacked visibility into what was actually working.",
    solution:
      "An integrated demand engine: intent-driven content, tightly-managed paid channels, and lifecycle automation — all measured in a single dashboard.",
    results: [
      { label: "Qualified pipeline", value: "3.2×" },
      { label: "CAC", value: "-29%" },
      { label: "Email revenue", value: "+85%" },
    ],
    technologies: ["HubSpot", "Google Ads", "GA4", "Webflow", "Segment"],
    gradient: "from-blue-500/30 via-sky-600/20 to-cyan-400/30",
    accent: "Growth",
  },
  {
    slug: "monarch-erp",
    title: "Monarch Operations Cloud",
    client: "Monarch",
    category: "Enterprise Solutions",
    year: "2024",
    summary: "A custom operations platform replacing six legacy tools.",
    overview:
      "Monarch, a national field-services company, ran on a patchwork of spreadsheets and aging software. We built a unified operations platform.",
    challenge:
      "Disconnected systems caused costly errors and hours of manual work daily. Leadership had no real-time view of operations.",
    solution:
      "A custom platform unifying scheduling, inventory, dispatch, and reporting — with role-based access and live dashboards across the org.",
    results: [
      { label: "Manual hours saved", value: "1,900/mo" },
      { label: "Order errors", value: "-91%" },
      { label: "Tools consolidated", value: "6 → 1" },
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS", "Prisma"],
    gradient: "from-slate-400/30 via-blue-600/20 to-indigo-500/30",
    accent: "Platform",
    featured: true,
  },
  {
    slug: "aerolite-marketing-site",
    title: "Aerolite Marketing Site",
    client: "Aerolite",
    category: "Websites",
    year: "2025",
    summary: "An award-worthy marketing site for a hardware launch.",
    overview:
      "Aerolite was launching a flagship drone and needed a marketing site that matched the ambition of the product.",
    challenge:
      "The site had to convey precision engineering and emotion while staying fast and accessible across every device.",
    solution:
      "A cinematic, scroll-driven experience with custom 3D-style product reveals — engineered to stay under strict performance budgets.",
    results: [
      { label: "Pre-orders", value: "12K" },
      { label: "Avg. time on page", value: "3m 40s" },
      { label: "Lighthouse", value: "99" },
    ],
    technologies: ["Next.js", "Framer Motion", "WebGL", "Tailwind", "Vercel"],
    gradient: "from-sky-400/30 via-cyan-500/20 to-blue-500/30",
    accent: "Launch",
  },
  {
    slug: "quanta-design-system",
    title: "Quanta Design System",
    client: "Quanta",
    category: "Enterprise Solutions",
    year: "2024",
    summary: "A design system that unified 40+ product teams.",
    overview:
      "Quanta's products had drifted into visual chaos. We built a shared design system and component library to bring them back together.",
    challenge:
      "Forty teams shipping independently meant inconsistent UX, duplicated effort, and slow delivery across the product suite.",
    solution:
      "A versioned, documented design system with accessible React components, design tokens, and adoption tooling for every team.",
    results: [
      { label: "UI build time", value: "-46%" },
      { label: "Accessibility", value: "WCAG AA" },
      { label: "Teams onboarded", value: "40+" },
    ],
    technologies: ["React", "Storybook", "TypeScript", "Figma", "Tokens Studio"],
    gradient: "from-blue-600/30 via-indigo-500/20 to-cyan-400/30",
    accent: "Systems",
  },
  {
    slug: "meridian-app",
    title: "Meridian Wellness App",
    client: "Meridian",
    category: "Mobile Apps",
    year: "2025",
    summary: "A habit-forming wellness app with 4.8★ and 250K installs.",
    overview:
      "Meridian wanted a wellness companion that people actually return to. We designed an experience built around gentle, daily habits.",
    challenge:
      "Wellness apps suffer from poor retention. The product needed to motivate without overwhelming, and feel calming throughout.",
    solution:
      "A serene, motion-led app with adaptive programs, streaks, and mindful notifications — tuned through rapid user testing.",
    results: [
      { label: "Installs", value: "250K" },
      { label: "30-day retention", value: "+41%" },
      { label: "Rating", value: "4.8★" },
    ],
    technologies: ["Flutter", "Firebase", "TypeScript", "RevenueCat"],
    gradient: "from-teal-400/30 via-cyan-500/20 to-blue-500/30",
    accent: "Wellness",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Rothkopf didn't just redesign our site — they rethought our entire digital presence. Conversion is up 38% and the team finally ships content without us.",
    name: "Sarah Chen",
    role: "VP Marketing",
    company: "Northwind",
    initials: "SC",
  },
  {
    quote:
      "The most senior, most communicative agency we've worked with. They treated our launch like it was their own company on the line.",
    name: "Marcus Webb",
    role: "Founder & CEO",
    company: "Lumen",
    initials: "MW",
  },
  {
    quote:
      "Our rebrand changed how the market sees us. Inbound leads jumped 44% and our sales team finally has a story they're proud to tell.",
    name: "Elena Rossi",
    role: "Chief Brand Officer",
    company: "Vertex",
    initials: "ER",
  },
  {
    quote:
      "They replaced six tools with one platform and saved us nearly 2,000 hours a month. The ROI was obvious within the first quarter.",
    name: "David Okafor",
    role: "COO",
    company: "Monarch",
    initials: "DO",
  },
  {
    quote:
      "Working with Rothkopf feels like adding a world-class product team overnight. Thoughtful, fast, and relentlessly detail-obsessed.",
    name: "Priya Nair",
    role: "Head of Product",
    company: "Halcyon",
    initials: "PN",
  },
];

export interface Value {
  icon: IconName;
  title: string;
  description: string;
}

export const coreValues: Value[] = [
  {
    icon: "Sparkles",
    title: "Craft over volume",
    description:
      "We'd rather ship one exceptional thing than ten average ones. Quality is non-negotiable.",
  },
  {
    icon: "Users",
    title: "Partnership over transactions",
    description:
      "Your goals become our goals. We win when you win — and we stay long after launch.",
  },
  {
    icon: "ShieldCheck",
    title: "Honesty over hype",
    description:
      "Straight talk, realistic timelines, and transparent pricing. No surprises, ever.",
  },
  {
    icon: "Rocket",
    title: "Momentum over perfection",
    description:
      "We ship, learn, and refine. Progress compounds when you keep moving with intent.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  gradient: string;
}

export const team: TeamMember[] = [
  {
    name: "Daniel Rothkopf",
    role: "Founder & Creative Director",
    bio: "Two decades turning ambitious ideas into category-defining products and brands.",
    initials: "DR",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    name: "Amara Bello",
    role: "Head of Engineering",
    bio: "Leads our engineering craft — performance, architecture, and shipping with confidence.",
    initials: "AB",
    gradient: "from-indigo-500 to-blue-400",
  },
  {
    name: "Jonas Meyer",
    role: "Design Director",
    bio: "Obsessed with typography, motion, and the details users feel but never notice.",
    initials: "JM",
    gradient: "from-cyan-500 to-teal-400",
  },
  {
    name: "Sofia Marin",
    role: "Head of Growth",
    bio: "Turns marketing spend into predictable, compounding revenue for every client.",
    initials: "SM",
    gradient: "from-sky-500 to-blue-400",
  },
  {
    name: "Leah Park",
    role: "Lead Product Strategist",
    bio: "Bridges business goals and product reality into roadmaps teams can execute.",
    initials: "LP",
    gradient: "from-blue-600 to-indigo-400",
  },
  {
    name: "Tobias Frank",
    role: "Principal Engineer",
    bio: "Architects the platforms and integrations that keep enterprise clients running.",
    initials: "TF",
    gradient: "from-teal-500 to-cyan-400",
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export const timeline: TimelineEntry[] = [
  {
    year: "2013",
    title: "The beginning",
    description:
      "Daniel Rothkopf founds the studio with a single belief: digital work should feel as premium as the brands it serves.",
  },
  {
    year: "2016",
    title: "First enterprise partner",
    description:
      "We sign our first enterprise client and grow from a studio of three into a full multidisciplinary team.",
  },
  {
    year: "2019",
    title: "Going global",
    description:
      "Projects span three continents. We open a distributed model that lets us hire the best talent, anywhere.",
  },
  {
    year: "2022",
    title: "Product & AI practice",
    description:
      "We launch dedicated product strategy and AI engineering practices to help clients build what's next.",
  },
  {
    year: "2025",
    title: "240+ projects delivered",
    description:
      "A milestone of 240 launches, 98% client retention, and over $120M in influenced revenue.",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "How much does a project cost?",
    answer:
      "Most engagements start at $10,000 and scale with scope. After a short discovery call we send a fixed, transparent proposal — no hourly surprises.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A focused website ships in 4–6 weeks; larger platforms and apps run 3–5 months. We share a clear timeline before we begin and hit our dates.",
  },
  {
    question: "Do you work with startups or only enterprises?",
    answer:
      "Both. We've taken startups from zero to launch and partnered with enterprises on multi-year platforms. What matters is ambition, not company size.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We offer ongoing support, optimisation, and growth retainers. Many clients stay with us for years — our 98% retention rate is something we're proud of.",
  },
  {
    question: "Who will I actually be working with?",
    answer:
      "Senior practitioners — the people doing the work. No account managers relaying messages, no junior hand-offs. You talk directly to your team.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes. Projects are typically split across milestones so cost tracks progress. We'll tailor a schedule that works for your budget.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We dig into your goals, users, and constraints to align on what success actually looks like.",
  },
  {
    number: "02",
    title: "Strategy & Design",
    description:
      "We translate insight into a design direction and plan — validated early, before a line of code.",
  },
  {
    number: "03",
    title: "Build & Iterate",
    description:
      "We engineer in tested, reusable pieces with you in the loop at every meaningful milestone.",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description:
      "We ship with care, measure what matters, and keep refining long after you go live.",
  },
];
