import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/shared/components/layout/site-footer";
import { SiteHeader } from "@/shared/components/layout/site-header";
import { LanguageProvider } from "@/shared/i18n/language-provider";
import { defaultLanguage, languageStorageKey } from "@/shared/i18n/config";
import { ThemeProvider } from "@/shared/components/ui/theme-provider";
import { siteConfig } from "@/shared/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name.en,
    template: `%s | ${siteConfig.shortName.en}`,
  },
  description: siteConfig.description.en,
  openGraph: {
    title: siteConfig.name.en,
    description: siteConfig.description.en,
    url: siteConfig.url,
    siteName: siteConfig.name.en,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name.en,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name.en,
    description: siteConfig.description.en,
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const languageBootstrapScript = `
    try {
      var language = localStorage.getItem('${languageStorageKey}');
      var resolved = language === 'ru' || language === 'en' ? language : '${defaultLanguage}';
      document.documentElement.lang = resolved;
      document.documentElement.dataset.language = resolved;
    } catch (error) {
      document.documentElement.lang = '${defaultLanguage}';
      document.documentElement.dataset.language = '${defaultLanguage}';
    }
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <script dangerouslySetInnerHTML={{ __html: languageBootstrapScript }} />
        <ThemeProvider>
          <LanguageProvider>
            <div className="flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
