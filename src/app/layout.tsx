import type { Metadata, Viewport } from "next";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Anton, JetBrains_Mono } from "next/font/google";
import { UkraineCallout } from "@/components/UkraineCallout";
import data from "@/constants/data.json";
import { METADATA } from "@/constants/metadata";
import AppProviders from "@/contexts/AppProviders";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { i18n } from "@/i18n-config";
import { ukraineCallout } from "@/user-preferences/callout";
import { getPreference } from "@/user-preferences/server";
import {
  colorSchemeQuery,
  DEFAULT_THEME_CHOICE,
  DEFAULT_THEME_VARIANT,
  THEME_MODES,
  themeColor,
  themeMode,
  themeVariant,
} from "@/user-preferences/theme";
import { getDictionary } from "@/utils/get-dictionary";

import { AppLayout } from "../layouts/AppLayout";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

/**
 * The theme is read from cookies onto <html>, which can't be wrapped in
 * <Suspense>, so the root layout renders per request (page loads only).
 * Client navigation keeps it mounted and only fetch the page segment below.
 */
export const instant = false;

export const viewport: Viewport = {
  colorScheme: "light dark",
};

const homeTitle = `${METADATA.title} – ${data.position}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL),
  title: { default: homeTitle, template: `%s | ${METADATA.title}` },
  applicationName: METADATA.shortName,
  description: METADATA.description,
  authors: METADATA.authors,
  openGraph: {
    type: "website",
    title: homeTitle,
    siteName: METADATA.shortName,
    description: METADATA.description,
    url: new URL(process.env.NEXT_PUBLIC_BASE_URL),
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = "en";
  const [messages, savedChoice, savedVariant, savedUkraineCallout] =
    await Promise.all([
      getDictionary(lang),
      getPreference(themeMode),
      getPreference(themeVariant),
      getPreference(ukraineCallout),
    ]);

  const choice = savedChoice ?? DEFAULT_THEME_CHOICE;
  const variant = savedVariant ?? DEFAULT_THEME_VARIANT;

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      data-theme-mode={choice === "system" ? undefined : choice}
      data-theme-variant={variant}
      className={`${anton.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {THEME_MODES.map((scheme) => (
          <meta
            key={scheme}
            name="theme-color"
            media={colorSchemeQuery(scheme)}
            content={themeColor(choice, variant, scheme)}
          />
        ))}
      </head>
      <body>
        <ThemeProvider initialChoice={choice} initialVariant={variant}>
          <AppProviders intl={{ locale: lang, messages: messages }}>
            <AppLayout
              callouts={
                savedUkraineCallout === "closed" ? null : <UkraineCallout />
              }
            >
              {children}
            </AppLayout>
          </AppProviders>
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}
