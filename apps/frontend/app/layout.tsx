import React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from './components/Header';
import StructuredData, { websiteSchema, createPersonSchema } from './components/StructuredData';
import DevToolsProtection from './components/DevToolsProtection';
import { Analytics } from "@vercel/analytics/react";
import { getProfile } from './lib/api';

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rahma Dwin | 2D Artist & Animator",
    template: "%s | Rahma Dwin",
  },
  description: "2D Artist | Character Visdev",
  keywords: ["kaku", "rahma dwin", "rahma dwi nanda", "portfolio", "projects", "artworks", "artist", "2D", "animations", "sketches", "illustrations", "digital art", "traditional art", "painting"],
  authors: [{ name: "Rahma Dwin", url: siteUrl }],
  creator: "Rahma Dwin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rahma Dwin | 2D Artist & Animator",
    description: "2D Artist | Character Visdev",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Rahma Dwin Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rahma Dwin Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahma Dwin | 2D Artist & Animator",
    description: "2D Artist | Character Visdev",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: "/favicon.ico"
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await getProfile();
  const socialLinks = (profile?.socials || [])
    .map((entry) => {
      const parts = entry.split("|");
      const rawUrl = parts.length > 1 ? parts[1] : entry;
      return rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
    })
    .filter(Boolean);

  return (
    <html lang="en">
      <head>
        <StructuredData data={websiteSchema} />
        <StructuredData data={createPersonSchema(socialLinks)} />
      </head>
      <body className={`${plusJakartaSans.className}`}>
        <DevToolsProtection />
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
