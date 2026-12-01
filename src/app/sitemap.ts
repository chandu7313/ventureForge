import type { MetadataRoute } from "next";

const site = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/sign-up`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/sign-in`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site}/refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
