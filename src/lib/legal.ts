/** Business details shown on legal and contact pages. Env vars override these defaults. */
export const LEGAL = {
  name: process.env.NEXT_PUBLIC_LEGAL_NAME || "VentureForge AI",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "mrcm7313@gmail.com",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "Ghattu, Gadwal, Telangana 509129, India",
  jurisdiction: "India",
  updated: "1 December 2026",
};
