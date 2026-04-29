/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION
 *  Edit this file to update ALL text, links, and metadata on the site.
 *  No coding knowledge required — every string is labeled clearly.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  // ── Brand ──────────────────────────────────────────────────────────────────
  name: "Apex",
  fullName: "Apex AI",

  // ── Hero Section ───────────────────────────────────────────────────────────
  hero: {
    badge: "Early Access · 2025",
    headlineLine1: "The Operating System",
    headlineLine2: "for Modern AI Teams",
    subtext:
      "Apex unifies your models, data pipelines, and team workflows into a single intelligent surface. Built for teams that move fast.",
    socialProof: "2,400+ teams already waiting",
  },

  // ── Waitlist Form ──────────────────────────────────────────────────────────
  waitlist: {
    inputPlaceholder: "Enter your work email",
    ctaButton: "Join Waitlist",
    successHeading: "You're on the list.",
    successBody:
      "We'll reach out as soon as your spot opens up. Follow us for updates.",
  },

  // ── Navigation ─────────────────────────────────────────────────────────────
  nav: {
    links: [
      { label: "Product", href: "#features" },
      { label: "Changelog", href: "#changelog" },
      { label: "Pricing", href: "#pricing" },
      { label: "Blog", href: "#blog" },
    ],
    ctaLabel: "Get Early Access",
    ctaHref: "#waitlist",
  },

  // ── Logo Cloud ─────────────────────────────────────────────────────────────
  logoCloud: {
    label: "Trusted by teams at",
    logos: [
      "Vercel",
      "Linear",
      "Figma",
      "Notion",
      "Stripe",
      "Resend",
      "Supabase",
      "Planetscale",
    ],
  },

  // ── Features / Bento Grid ──────────────────────────────────────────────────
  features: {
    sectionLabel: "Features",
    sectionHeadline: "Everything your AI stack needs.",
    cards: [
      {
        id: "orchestration",
        badge: "Orchestration",
        title: "One surface. Every model.",
        description:
          "Route tasks intelligently across GPT-4o, Claude 4, Gemini, and your own fine-tuned models. Zero context switching, maximum throughput.",
        stat: "99.97%",
        statLabel: "uptime SLA",
        size: "large" as const,
        icon: "zap",
        // decorative branches shown in the card — edit freely
        branches: ["main", "feat/v2", "staging"],
      },
      {
        id: "observability",
        badge: "Observability",
        title: "See every token in flight.",
        description:
          "Real-time traces, cost attribution, and latency breakdowns across every AI call.",
        size: "small" as const,
        icon: "eye",
      },
      {
        id: "collaboration",
        badge: "Collaboration",
        title: "Ship prompts like code.",
        description:
          "Version control, peer review, and A/B testing for your entire prompt library.",
        size: "small" as const,
        icon: "git-branch",
        branches: ["main", "feat/v2", "staging"],
      },
    ],
  },

  // ── CTA Section ────────────────────────────────────────────────────────────
  cta: {
    headlineStart: "Ready to build with AI",
    headlineEmphasis: " that actually works?",
    subtext:
      "Join thousands of engineers and teams building the next generation of AI applications on Apex.",
  },

  // ── Footer ─────────────────────────────────────────────────────────────────
  footer: {
    tagline: "Built for the teams building tomorrow.",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Security", href: "/security" },
      { label: "Status", href: "https://status.apex.ai" },
    ],
    social: [
      { label: "Twitter", href: "https://twitter.com/apexai" },
      { label: "GitHub", href: "https://github.com/apexai" },
    ],
    copyright: `© ${new Date().getFullYear()} Apex Technologies, Inc. All rights reserved.`,
  },

  // ── SEO & Open Graph ───────────────────────────────────────────────────────
  seo: {
    title: "Apex AI — The Operating System for Modern AI Teams",
    description:
      "Apex unifies your models, data pipelines, and team workflows into a single intelligent surface. Join 2,400+ teams on the waitlist.",
    url: "https://apex.ai",
    ogImage: "/og.png",
    twitterHandle: "@apexai",
    keywords: [
      "AI platform",
      "LLM orchestration",
      "AI infrastructure",
      "prompt management",
      "model routing",
      "AI teams",
    ],
  },
};

export type SiteConfig = typeof siteConfig;
