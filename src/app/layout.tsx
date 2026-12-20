import type { Metadata } from "next";
import { ExperienceShell } from "@/components/experience/ExperienceShell";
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
      { url: "/assets/branding/logo.png", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico?v=2", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/apple-touch-icon.png?v=2",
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
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#060918] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <ExperienceShell>{children}</ExperienceShell>
      </body>
    </html>
  );
}
