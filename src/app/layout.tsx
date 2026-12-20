import type { Metadata } from "next";
import { EntranceVeil } from "@/components/prologue/EntranceVeil";
import { PrologueNav } from "@/components/prologue/PrologueNav";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  applicationName: site.name,
  alternates: {
    canonical: site.domain,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/assets/branding/icon-circle.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.domain,
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [
      {
        url: site.assets.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [site.assets.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#arrival"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#060918] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <EntranceVeil />
        <PrologueNav />
        <main id="main" className="relative">
          {children}
        </main>
      </body>
    </html>
  );
}
