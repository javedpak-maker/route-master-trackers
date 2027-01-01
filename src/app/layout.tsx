import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071428",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.shortName} — Route Master Trackers`,
  },
  description:
    "Automotive-grade GPS/GSM vehicle tracking for cars, motorcycles, wireless OBD, corporate fleets, and bank-leased vehicles across Pakistan. 24/7 Control Room & tax-included PKR packages.",
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.url,
    siteName: siteConfig.companyName,
    title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    description:
      "Real-time GPS/GSM vehicle tracking, engine immobilization, wireless OBD & voice monitoring, and 24/7 control room security across Pakistan.",
    images: [
      {
        url: "/images/hero-executive-car.jpg",
        width: 1200,
        height: 630,
        alt: "Route Master Trackers (Pvt.) Ltd. — Smart Tracking. Secure Tomorrow.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0B1324] antialiased selection:bg-[#0B63F6]/15 selection:text-[#071428]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
