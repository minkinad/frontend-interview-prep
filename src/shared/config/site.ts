const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const siteConfig = {
  name: {
    en: "Frontend Interview Preparation Platform",
    ru: "Платформа подготовки к frontend-интервью",
  },
  shortName: {
    en: "Frontend Prep",
    ru: "Frontend Prep",
  },
  description: {
    en: "Production-grade frontend interview preparation for modern engineers.",
    ru: "Практическая подготовка к frontend-интервью для современных инженеров.",
  },
  subtitle: {
    en: "Modern frontend interviews",
    ru: "Современные frontend-интервью",
  },
  footerNote: {
    en: "Built for static deployment and deliberate interview practice.",
    ru: "Сделано для статического деплоя и осознанной подготовки к интервью.",
  },
  url: siteUrl,
  ogImage: `${siteUrl}${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og-cover.svg`,
  nav: [
    { href: "/roadmaps", label: { en: "Roadmaps", ru: "Роадмапы" } },
    { href: "/topics", label: { en: "Topics", ru: "Темы" } },
    { href: "/interview", label: { en: "Interview Mode", ru: "Режим интервью" } },
    { href: "/search", label: { en: "Search", ru: "Поиск" } },
  ],
} as const;
