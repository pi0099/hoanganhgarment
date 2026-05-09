import type { SiteContent } from "@/types/site";

export const siteContent: SiteContent = {
  siteName: "Premium Web Studio",
  domain: "premium-web.example",
  title: "Premium Web Studio | Modern Website Experiences",
  description:
    "Premium Web Studio crafts fast, modern, conversion-focused websites with polished UX and scalable frontend architecture.",
  heroTagline: "Design-led engineering for ambitious brands",
  heroHeading: "Build a premium website that looks beautiful and performs fast",
  heroDescription:
    "We combine strategic UX, clean Next.js architecture, and modern UI systems to deliver digital experiences that convert on every screen size.",
  primaryCta: "Book a discovery call",
  secondaryCta: "View project roadmap",
  trustText: "Trusted by growth-stage teams and enterprise product leaders.",
  stats: [
    { value: "95+", label: "Lighthouse performance benchmark" },
    { value: "2.1s", label: "Average mobile page load" },
    { value: "100%", label: "Responsive coverage on key breakpoints" },
  ],
  features: [
    {
      title: "Clean architecture",
      description:
        "Composable sections, scalable folder structure, and reusable primitives for long-term maintainability.",
    },
    {
      title: "Premium visual system",
      description:
        "Balanced spacing, strong typography hierarchy, soft gradients, and refined interaction details.",
    },
    {
      title: "SEO and performance first",
      description:
        "Metadata strategy, semantic HTML, optimized assets, and a lightweight rendering pipeline.",
    },
  ],
  steps: [
    {
      title: "Discover",
      detail:
        "Capture business goals, audience segments, conversion objectives, and visual direction.",
    },
    {
      title: "Design",
      detail:
        "Build a consistent UI system and homepage prototype with responsive interactions.",
    },
    {
      title: "Develop",
      detail:
        "Implement in Next.js with Tailwind and Framer Motion, then optimize for speed and SEO.",
    },
    {
      title: "Launch and iterate",
      detail:
        "Track performance metrics, monitor behavior, and refine based on user data.",
    },
  ],
  footerNote: "Ready for production deployment on Vercel.",
};
