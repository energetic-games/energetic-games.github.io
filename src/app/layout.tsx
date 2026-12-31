import type { Metadata, Viewport } from "next";
import React from "react";
import "./globals.css";
import { STUDIO } from "@/data/games";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const viewport: Viewport = {
  themeColor: "#080C16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO.siteUrl),
  applicationName: STUDIO.displayName,
  category: "games",
  title: {
    default: `${STUDIO.displayName} — Mobile Game Studio | Android Games`,
    template: `%s | ${STUDIO.displayName}`,
  },
  description:
    "Energetic Games is an indie mobile game studio crafting fast, smooth Android games including Tech Factory: Idle Tycoon, Image Puzzle - Hard Riddles, Multi Math, and Eleven Plus.",
  keywords: [...STUDIO.keywords],
  authors: [{ name: STUDIO.name, url: STUDIO.siteUrl }],
  creator: STUDIO.name,
  publisher: STUDIO.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/image/logo.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${STUDIO.displayName} — Mobile Game Studio`,
    description: STUDIO.tagline,
    url: `${STUDIO.siteUrl}/`,
    siteName: STUDIO.displayName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/games/tech-factory/cover.jpeg",
        width: 1280,
        height: 720,
        alt: "Tech Factory: Idle Tycoon — Featured game by Energetic Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO.displayName} — Mobile Game Studio`,
    description: STUDIO.tagline,
    images: ["/images/games/tech-factory/cover.jpeg"],
  },
  verification: {
    google: "a6TbOrhj06j4brkrvOwMnGJ9R7_ZC9AUxBDHgi7mNQU",
  },
};

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${STUDIO.siteUrl}/#organization`,
        name: STUDIO.displayName,
        alternateName: STUDIO.name,
        url: `${STUDIO.siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${STUDIO.siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
        email: STUDIO.email,
        sameAs: [STUDIO.playStoreDeveloperUrl, STUDIO.youtubeUrl],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: STUDIO.email,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${STUDIO.siteUrl}/#website`,
        url: `${STUDIO.siteUrl}/`,
        name: STUDIO.displayName,
        description: STUDIO.tagline,
        publisher: {
          "@id": `${STUDIO.siteUrl}/#organization`,
        },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col bg-[#080C16] text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
