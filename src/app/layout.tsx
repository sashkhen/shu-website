import type { Metadata, Viewport } from "next";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";
import { METADATA } from "@/constants/metadata";
import AppProviders from "@/contexts/AppProviders";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { i18n } from "@/i18n-config";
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

const iosevka = localFont({
  variable: "--font-iosevka",
  display: "swap",
  src: [
    // {
    //   path: "../assets/fonts/Iosevka-ExtraLight.woff2",
    //   weight: "200",
    //   style: "normal",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-ExtraLightOblique.woff2",
    //   weight: "200",
    //   style: "oblique",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-Light.woff2",
    //   weight: "300",
    //   style: "normal",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-LightOblique.woff2",
    //   weight: "300",
    //   style: "oblique",
    // },

    {
      path: "../assets/fonts/Iosevka-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/Iosevka-Oblique.woff2",
      weight: "400",
      style: "oblique",
    },
    {
      path: "../assets/fonts/Iosevka-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    // {
    //   path: "../assets/fonts/Iosevka-MediumOblique.woff2",
    //   weight: "500",
    //   style: "oblique",
    // },
    {
      path: "../assets/fonts/Iosevka-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    // {
    //   path: "../assets/fonts/Iosevka-SemiBoldOblique.woff2",
    //   weight: "600",
    //   style: "oblique",
    // },
    {
      path: "../assets/fonts/Iosevka-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    // {
    //   path: "../assets/fonts/Iosevka-BoldOblique.woff2",
    //   weight: "700",
    //   style: "oblique",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-ExtraBold.woff2",
    //   weight: "800",
    //   style: "normal",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-ExtraBoldOblique.woff2",
    //   weight: "800",
    //   style: "oblique",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-Heavy.woff2",
    //   weight: "900",
    //   style: "normal",
    // },
    // {
    //   path: "../assets/fonts/Iosevka-HeavyOblique.woff2",
    //   weight: "900",
    //   style: "oblique",
    // },
  ],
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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL),
  title: { default: METADATA.title, template: `%s | ${METADATA.title}` },
  applicationName: METADATA.shortName,
  description: METADATA.description,
  authors: METADATA.authors,
  openGraph: {
    type: "website",
    title: METADATA.title,
    siteName: METADATA.shortName,
    description: METADATA.description,
    url: new URL(process.env.NEXT_PUBLIC_BASE_URL),
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = "en";
  const [messages, savedChoice, savedVariant] = await Promise.all([
    getDictionary(lang),
    getPreference(themeMode),
    getPreference(themeVariant),
  ]);

  const choice = savedChoice ?? DEFAULT_THEME_CHOICE;
  const variant = savedVariant ?? DEFAULT_THEME_VARIANT;

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      data-theme-mode={choice === "system" ? undefined : choice}
      data-theme-variant={variant}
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
      <body className={`${iosevka.variable}`}>
        <ThemeProvider initialChoice={choice} initialVariant={variant}>
          <AppProviders intl={{ locale: lang, messages: messages }}>
            <AppLayout>{children}</AppLayout>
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
