import type { MetadataRoute } from "next";

const site = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/report/", "/validate/", "/billing", "/compare", "/competitors", "/settings", "/print/", "/share/", "/reset-password"],
      },
    ],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
