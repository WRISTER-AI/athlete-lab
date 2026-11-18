import type { Metadata } from "next";
import { assets } from "./data";

export const siteUrl = "https://www.theathletelab.net";
export const businessId = `${siteUrl}/#business`;

export function pageMetadata(title: string, description: string, path: string, image = assets.franClassStrength): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title, description, url: `${siteUrl}${path}`, siteName: "The Athlete Lab",
      type: "website", locale: "en_US",
      images: [{ url: new URL(image, siteUrl).href, alt: "The Athlete Lab youth athletic training in Pembroke, Massachusetts" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [new URL(image, siteUrl).href] },
  };
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": businessId,
  name: "The Athlete Lab",
  url: siteUrl,
  description: "Youth athletic training at City Arena in Pembroke, Massachusetts. Mini Soccer for ages 3–5, Intro to Speed & Agility for ages 5–8, and Youth Sports Performance for ages 9–18 across all sports.",
  telephone: "+1-617-888-9854",
  email: "theathletelab@yahoo.com",
  logo: `${siteUrl}/AthleteLab%20Logo%20Main.png`,
  image: `${siteUrl}${assets.franClassStrength}`,
  // City Arena is rented class space, not an Athlete Lab storefront.
  location: {
    "@type": "Place", name: "City Arena",
    address: { "@type": "PostalAddress", streetAddress: "708 Washington Street", addressLocality: "Pembroke", addressRegion: "MA", postalCode: "02359", addressCountry: "US" },
  },
  areaServed: ["Pembroke, MA", "Hanover, MA", "South Shore, Massachusetts"],
  sameAs: [assets.facebook, assets.tiktok],
};
