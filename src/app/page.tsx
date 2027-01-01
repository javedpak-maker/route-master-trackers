import type { Metadata } from "next";
import Link from "next/link";
import {
  Radio,
  Headphones,
  Smartphone,
  Receipt,
  ShieldCheck,
  MessageCircle,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { HeroSlider } from "@/components/HeroSlider";
import { PackageShowcase } from "@/components/PackageShowcase";
import { ControlRoomPreview } from "@/components/ControlRoomPreview";

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
  description:
    "Smart GPS/GSM vehicle tracking for cars, motorcycles, wireless OBD, and corporate fleets across Pakistan. Tax-included PKR packages with 24/7 Control Room.",
  alternates: {
    canonical: "/",
  },
};

const TRUST_METRICS = [
  { icon: Radio, label: "Real-Time GPS/GSM" },
  { icon: Headphones, label: "24/7 Control Room" },
  { icon: Smartphone, label: "Web & Mobile App" },
  { icon: Receipt, label: "Tax-Included Pricing" },
  { icon: ShieldCheck, label: "Recovery Assistance" },
];

const INSTALL_STEPS = [
  {
    step: "01",
    icon: MessageCircle,
    title: "Choose Package on WhatsApp",
    detail: "Select your car, bike, or wireless OBD plan with transparent PKR pricing.",
  },
  {
    step: "02",
    icon: Wrench,
    title: "Schedule Technician",
    detail: "Verified RMT technician dispatched for clean, concealed installation.",
  },
  {
    step: "03",
    icon: CheckCircle2,
    title: "Live Tracking Activated",
    detail: "Instant Web Portal, Mobile App, and 24/7 Control Room onboarding.",
  },
];

export default function HomePage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.companyName,
    alternateName: siteConfig.shortName,
    description:
      "GPS/GSM vehicle tracking, wireless OBD & voice monitoring, and 24/7 control room security for cars, motorcycles, and corporate fleets.",
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logoPath}`,
    telephone: siteConfig.phoneDisplay,
    priceRange: "PKR 9,000 - PKR 32,000",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* Full-Bleed Cinematic Hero Slider */}
      <HeroSlider />

      {/* Single Horizontal Trust Metrics Strip */}
      <section
        aria-label="Core RMT Guarantees"
        className="bg-white border-b border-[#D8E0EC]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TRUST_METRICS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0B1324]"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#0B63F6]"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Interactive Package Showcase */}
      <PackageShowcase />

      {/* 24/7 Control Room & Live Telemetry Preview */}
      <ControlRoomPreview />

      {/* 3-Step Fast Installation Strip */}
      <section className="py-16 lg:py-24 bg-[#F6F8FB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
              Fast Onboarding
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1324]">
              Installed &amp; Active in Three Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTALL_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#D8E0EC] bg-white p-6"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-xs font-bold tracking-widest text-[#0B63F6] tabular-nums">
                      STEP {item.step}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F8FB] border border-[#D8E0EC] text-[#071428]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1324]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Corporate & Bank-Leased Direct Callout */}
          <div className="mt-10 rounded-2xl bg-[#071428] border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0E2240] border border-white/10 text-[#0B63F6]">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Corporate Fleet or Bank-Leased Vehicle?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Activate dedicated Web Portal &amp; Mobile App access starting
                  from PKR 3,000/-.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/corporate-bank-leased"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>View Access Plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  "Salam RMT, I need Web/App access for my bank-leased/corporate vehicle."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
