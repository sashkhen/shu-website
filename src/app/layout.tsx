import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@/user-preferences/theme/theme.css";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";
import { METADATA } from "@/constants/metadata";
import AppProviders from "@/contexts/AppProviders";
import { i18n } from "@/i18n-config";
import { DEFAULT_THEME_VARIANT } from "@/user-preferences/theme";
import ThemeScript from "@/user-preferences/theme/ThemeScript";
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
  const messages = await getDictionary(lang);

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      data-theme-variant={DEFAULT_THEME_VARIANT}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className={`${iosevka.variable}`}>
        <AppProviders intl={{ locale: lang, messages: messages }}>
          <AppLayout>{children}</AppLayout>
        </AppProviders>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}
