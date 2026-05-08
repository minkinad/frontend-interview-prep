const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const siteConfig = {
  name: "Frontend Interview Preparation Platform",
  shortName: "Frontend Prep",
  description:
    "Production-grade frontend interview preparation for modern engineers.",
  url: siteUrl,
  ogImage: `${siteUrl}${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og-cover.svg`,
  nav: [
    { href: "/roadmaps", label: "Roadmaps" },
    { href: "/topics", label: "Topics" },
    { href: "/interview", label: "Interview Mode" },
    { href: "/search", label: "Search" },
  ],
} as const;
