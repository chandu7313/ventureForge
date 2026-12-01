/** Business details shown on legal pages. Set these in your environment before going live. */
export const LEGAL = {
  name: process.env.NEXT_PUBLIC_LEGAL_NAME || "VentureForge AI",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "",
  jurisdiction: "India",
  updated: "1 December 2026",
};
