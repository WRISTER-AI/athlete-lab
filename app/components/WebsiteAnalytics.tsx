"use client";

import { Analytics } from "@vercel/analytics/next";

// Only mounted on production. Track public pages, never review contents or URL parameters.
export default function WebsiteAnalytics() {
  return <Analytics beforeSend={(event) => {
    const url = new URL(event.url);
    if (url.pathname.startsWith("/api/") || url.pathname === "/write-review") return null;
    url.search = "";
    url.hash = "";
    return { ...event, url: url.toString() };
  }} />;
}
