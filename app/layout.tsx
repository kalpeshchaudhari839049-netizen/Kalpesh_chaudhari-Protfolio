import type { Metadata } from "next";
import Script from "next/script";
import ThemeCustomizer from "./components/ThemeCustomizer";
import { portfolioData } from "./data/portfolio";
import { themeBootstrapScript } from "./theme";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolioData.identity.name} | ${portfolioData.siteLabel}`,
  description: portfolioData.identity.summary,
  applicationName: `${portfolioData.identity.name} Portfolio`,
  keywords: ["Kalpesh Chaudhari", "Data Science", "Software Developer", "Python", "Portfolio"],
  openGraph: {
    type: "website",
    title: `${portfolioData.identity.name} | ${portfolioData.siteLabel}`,
    description: portfolioData.identity.summary,
    siteName: `${portfolioData.identity.name} Portfolio`,
  },
  twitter: {
    card: "summary",
    title: `${portfolioData.identity.name} | ${portfolioData.siteLabel}`,
    description: portfolioData.identity.summary,
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-preferences" strategy="beforeInteractive">
          {themeBootstrapScript}
        </Script>
        {children}
        <ThemeCustomizer />
      </body>
    </html>
  );
}
