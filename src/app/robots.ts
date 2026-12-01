import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const site = siteUrl();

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
