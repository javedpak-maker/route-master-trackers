/**
 * Central configuration for Route Master Trackers (Pvt.) Ltd. (RMT).
 * Update `whatsappNumber` and `phoneDisplay` here to reflect across the entire site.
 */
export const siteConfig = {
  companyName: "Route Master Trackers (Pvt.) Ltd.",
  shortName: "RMT",
  tagline: "SMART TRACKING. SECURE TOMORROW.",
  url: "https://routemastertrackers.com",
  // Replace this placeholder with your official RMT WhatsApp business number (country code + number, no '+' or spaces)
  whatsappNumber: "923000000000",
  // Replace with your formatted display number
  phoneDisplay: "+92 300 0000000",
  email: "info@routemastertrackers.com",
  logoPath: "/images/rmt-logo.png",
  country: "PK",
  currency: "PKR",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Packages", href: "/packages" },
    { label: "Corporate & Bank", href: "/corporate-bank-leased" },
    { label: "Service Policies", href: "/service-policies" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/**
 * Generates a clean pre-filled WhatsApp click-to-chat URL using the central WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats integer PKR values consistently (e.g., 15000 -> "PKR 15,000/-").
 */
export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}/-`;
}
