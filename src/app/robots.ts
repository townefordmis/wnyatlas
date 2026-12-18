import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(process.env.WNYATLAS_REDESIGN_PREVIEW === "1" ? { disallow: "/" } : { allow: "/" }),
    },
    sitemap: "https://www.wnyatlas.com/sitemap.xml",
    host: "https://www.wnyatlas.com",
  };
}
