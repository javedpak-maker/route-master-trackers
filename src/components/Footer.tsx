import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { PACKAGES } from "@/data/packages";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Salam RMT, I would like to schedule a vehicle tracker installation."
  );

  return (
    <footer className="bg-[#071428] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-[#071428]">
                <Image
                  src={siteConfig.logoPath}
                  alt="Route Master Trackers Logo"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-base font-bold tracking-tight text-white">
                  ROUTE MASTER TRACKERS
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              GPS/GSM vehicle tracking, wireless OBD &amp; voice monitoring,
              and 24/7 control room security for cars, bikes, and fleets.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Support</span>
              </a>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 tabular-nums">
                <Phone className="h-4 w-4 text-[#0B63F6]" aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </span>
            </div>
          </div>

          {/* All 9 Device Pages (SEO Internal Linking) */}
          <div className="lg:col-span-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
              Tracking Devices &amp; Packages
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {PACKAGES.map((pkg) => (
                <li key={pkg.slug}>
                  <Link
                    href={`/devices/${pkg.slug}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400 mb-4">
              Company &amp; Policies
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/packages"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Compare All Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-bank-leased"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Corporate &amp; Bank-Leased Access
                </Link>
              </li>
              <li>
                <Link
                  href="/service-policies"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Service SOPs &amp; Transparent Charges
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Book Installation (WhatsApp Desk)
                </Link>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-white/10 bg-[#0E2240]/70 px-3.5 py-2.5 text-xs text-slate-300">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#0B63F6]"
                aria-hidden="true"
              />
              <span>24/7 Control Room Active Nationwide</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © 2027 {siteConfig.companyName} All rights reserved.
          </p>
          <p>All listed public package prices include applicable taxes.</p>
        </div>
      </div>
    </footer>
  );
}
