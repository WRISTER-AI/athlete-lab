import type { Metadata } from "next";
import { Inter, Outfit, Syncopate } from "next/font/google";
import "./globals.css";
import { businessSchema, siteUrl } from "./lib/seo";
import StructuredData from "./components/StructuredData";
import WebsiteAnalytics from "./components/WebsiteAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-syncopate",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "d7Q6o5LfdgdHsasdavBAzcyfn4C1vscwogl4ldCjlbY",
    other: { "msvalidate.01": "583D6E2515867D737DE4E7BA86090BAD" },
  },
  title: "The Athlete Lab | Youth Athletic Training in Pembroke, MA",
  description:
    "Youth speed, strength, and conditioning training for ages 3 to 18 on the South Shore of Massachusetts. Classes in Pembroke, serving families across the South Shore. Book a session today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${syncopate.variable}`}>
      <body>
        <StructuredData data={businessSchema} />
        {children}
        {process.env.VERCEL_ENV === "production" && <WebsiteAnalytics />}
      </body>
    </html>
  );
}
