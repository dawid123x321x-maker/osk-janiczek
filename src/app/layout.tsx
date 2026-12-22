import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { OfflineBanner } from "@/components/offline-banner";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kurs prawa jazdy kat. B, Żegocina i powiat bocheński | OSK Piotr Janiczek",
    template: "%s | OSK Piotr Janiczek",
  },
  description:
    "Ośrodek Szkolenia Kierowców Piotr Janiczek z Żegociny. Kurs prawa jazdy kat. B dla powiatu bocheńskiego, jazdy po Nowym Sączu, 2 h jazdy gratis i nauka teorii online na oficjalnej bazie pytań.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: site.shortName,
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1d38",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {children}
        <OfflineBanner />
      </body>
    </html>
  );
}
