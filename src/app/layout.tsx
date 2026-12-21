import type { Metadata } from "next";
import "maplibre-gl/dist/maplibre-gl.css";
import "./globals.css";
import "./redesign.css";
import "./reading-layout.css";
import "./communities.css";
import "./phase-two.css";
import "./phase-three.css";
import "./phase-four.css";
import "./phase-six.css";
import "./group-pages.css";
import { AnchorNavigation } from "@/components/anchor-navigation";
import { NearbySearchProvider } from "@/components/nearby-search-context";

import { SiteContactFooter } from "@/components/atlas-footer";
import { BackToTop } from "@/components/back-to-top";
import { SiteAnalytics } from "@/components/site-analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wnyatlas.com"),
  title: {
    default: "WNYAtlas | Western New York Environmental History",
    template: "%s | WNYAtlas",
  },
  description:
    "An evidence-based public atlas of Western New York's industrial, environmental, cleanup, and redevelopment history.",
  applicationName: "WNYAtlas",
  verification: {
    google: "6oRMbwPchT-o-6Gw1RcJejuupMVeALsiKdKiTay-ykI",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "WNYAtlas",
    title: "WNYAtlas | Western New York Environmental History",
    description:
      "Explore documented industrial sites, waterways, waste sites, cleanup projects, and environmental history across Western New York.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "WNYAtlas — Western New York Industrial and Environmental Atlas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WNYAtlas | Western New York Environmental History",
    description:
      "Explore documented industrial sites, waterways, cleanup projects, and environmental history across Western New York.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: process.env.WNYATLAS_REDESIGN_PREVIEW !== "1",
    follow: true,
    googleBot: {
      index: process.env.WNYATLAS_REDESIGN_PREVIEW !== "1",
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Measurement IDs are public. Keep the site's default in source so deployment
  // works without a host-specific setting; an environment value can override it.
  const measurementId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ?? "G-2MQS4VS1PP";
  const analyticsEnabled = process.env.NODE_ENV === "production"
    && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")
    && /^G-[A-Z0-9]+$/.test(measurementId);
  return (
    <html lang="en">
      <body>
        {process.env.WNYATLAS_REDESIGN_PREVIEW === "1" && <aside className="preview-banner">DESIGN PREVIEW · For Scott’s review · The live Atlas is unchanged</aside>}
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div id="main-content"><NearbySearchProvider>{children}</NearbySearchProvider></div>
        <BackToTop />
        <AnchorNavigation />
        <SiteContactFooter />
        {analyticsEnabled && <SiteAnalytics measurementId={measurementId} />}
      </body>
    </html>
  );
}
