/**
 * Public base URL of the site, resolved at build and run time:
 * NEXT_PUBLIC_APP_URL → Vercel's production domain → legacy APP_URL → deployment URL → local dev.
 */
export function siteUrl() {
  const clean = (u: string) => u.trim().replace(/\/$/, "");
  if (process.env.NEXT_PUBLIC_APP_URL) return clean(process.env.NEXT_PUBLIC_APP_URL);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${clean(process.env.VERCEL_PROJECT_PRODUCTION_URL)}`;
  if (process.env.APP_URL) return clean(process.env.APP_URL);
  if (process.env.VERCEL_URL) return `https://${clean(process.env.VERCEL_URL)}`;
  return "http://localhost:3000";
}
