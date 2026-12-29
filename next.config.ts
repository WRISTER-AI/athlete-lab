import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Wix still generates some booking links on the main website's domain.
    // Keep their paths and query parameters when sending visitors to Wix.
    const bookingRedirects = [
      "/book-now",
      "/booking-calendar/:path*",
      "/service-page/:path*",
      "/booking-form/:path*",
      "/pricing-plans/:path*",
      "/checkout",
    ].map((path) => ({
      source: path,
      destination: `https://bookings.theathletelab.net${path}`,
      permanent: false,
    }));
    // Templates create a fresh Wix checkout per visitor, never a shared cart.
    // Use ordinary anchors for these purchase routes to avoid prefetching.
    const packageRedirects = [
      ["/buy/christmas-5-sessions", "7e0a4116-d536-4af0-b754-1f17e353a482"],
      ["/buy/christmas-10-sessions", "1bcf505e-b08e-4724-b84d-82ccd820eb04"],
      ["/buy/shared-5-pack", "88b024b4-6d68-4c25-8f65-df47d45a5c72"],
      ["/buy/shared-10-pack", "7030a8bd-7ff9-499e-a1e0-6c59265ed1f7"],
    ].map(([source, templateId]) => ({
      source,
      destination: `https://www.wixapis.com/ecom/v1/checkout-templates/${templateId}/create-and-redirect-to-checkout?siteId=9cc93184-95fb-492d-9187-1d4ce30db037`,
      permanent: false,
    }));
    return [
      { source: "/soccer", destination: "/#programs", permanent: true },
      { source: "/pricing-plans/list", destination: "/#programs", permanent: false },
      ...packageRedirects,
      ...bookingRedirects,
    ];
  },
};

export default nextConfig;
