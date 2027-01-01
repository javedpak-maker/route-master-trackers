import type { Metadata } from "next";
import { Phone, Headphones, ShieldCheck, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { ContactRequestBuilder } from "@/components/ContactRequestBuilder";

export const metadata: Metadata = {
  title: "Contact & Direct WhatsApp Booking Desk",
  description:
    "Schedule your GPS vehicle tracker installation with Route Master Trackers (Pvt.) Ltd. Direct WhatsApp lead desk and 24/7 Control Room support.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const directHref = buildWhatsAppUrl(
    "Salam RMT, I would like to speak with your installation desk."
  );

  return (
    <div className="bg-[#F6F8FB]">
      {/* Page Header */}
      <section className="bg-[#071428] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
            Direct WhatsApp Lead Desk
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            Book Your Installation
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Build your installation request below and send it straight to our
            official WhatsApp booking desk for immediate scheduling.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Request Builder */}
            <div className="lg:col-span-7">
              <ContactRequestBuilder />
            </div>

            {/* Right: Direct Desk Info */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#071428] text-white p-6 sm:p-8 border border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B63F6]">
                  24/7 Operations
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  {siteConfig.companyName}
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  {siteConfig.tagline}
                </p>

                <div className="mt-6 space-y-4 pt-6 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-5 w-5 shrink-0 text-[#0B63F6] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        WhatsApp &amp; Booking Line
                      </p>
                      <p className="text-base font-semibold text-white tabular-nums">
                        {siteConfig.phoneDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Headphones
                      className="h-5 w-5 shrink-0 text-[#0B63F6] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Control Room Availability
                      </p>
                      <p className="text-sm font-medium text-white">
                        Active 24 Hours / 7 Days Nationwide
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="h-5 w-5 shrink-0 text-[#0B63F6] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Pricing Transparency
                      </p>
                      <p className="text-sm font-medium text-white">
                        All listed package prices include applicable taxes
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={directHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat Directly</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
