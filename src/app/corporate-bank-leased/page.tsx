import type { Metadata } from "next";
import {
  Building2,
  Check,
  MessageCircle,
  ShieldCheck,
  FileCheck2,
  Landmark,
} from "lucide-react";
import { CORPORATE_ACCESS_PLANS } from "@/data/packages";
import { buildWhatsAppUrl, formatPKR } from "@/config/site";

export const metadata: Metadata = {
  title: "Corporate & Bank-Leased Vehicle Access",
  description:
    "Dedicated Web Portal and Mobile App access plans for bank-leased, financed, and corporate fleet vehicles with Route Master Trackers (Pvt.) Ltd.",
  alternates: {
    canonical: "/corporate-bank-leased",
  },
};

const AUTHORIZATION_TERMS = [
  "Valid CNIC and vehicle registration / bank lease authorization required prior to credential issuance.",
  "Bank-leased vehicles require institutional NOC or verified lessor approval for digital portal access.",
  "Corporate fleet accounts can consolidate multiple financed or company-owned units under one master login.",
  "All digital access fees are transparent and communicated upfront before activation.",
];

export default function CorporateBankLeasedPage() {
  const corporateWhatsAppHref = buildWhatsAppUrl(
    "Salam RMT, I need Web/App access for my bank-leased/corporate vehicle."
  );

  return (
    <div className="bg-[#F6F8FB]">
      {/* Header */}
      <section className="bg-[#071428] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E2240]/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 mb-4">
            <Landmark className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
            <span>Financed &amp; Fleet Telematics</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Corporate &amp; Bank-Leased Vehicle Access
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Official Web Portal and Mobile App access tariffs for financed,
            bank-leased, and corporate fleet vehicles.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORPORATE_ACCESS_PLANS.map((plan, index) => {
              const isBundle = index === 0;
              const planMessage = `Salam RMT, I need ${plan.name} (${formatPKR(
                plan.price
              )}) for my bank-leased/corporate vehicle.`;

              return (
                <article
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl bg-white border p-6 sm:p-7 ${
                    isBundle
                      ? "border-[#0B63F6] ring-1 ring-[#0B63F6]/20"
                      : "border-[#D8E0EC]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-md bg-[#F6F8FB] border border-[#D8E0EC] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        {plan.badge}
                      </span>
                      {isBundle && (
                        <span className="rounded-md bg-[#071428] px-2.5 py-1 text-[11px] font-semibold text-white">
                          Recommended
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-[#0B1324]">
                      {plan.name}
                    </h2>

                    <div className="mt-4 pt-4 border-t border-[#D8E0EC]">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                        Official Access Fee
                      </p>
                      <p className="mt-1 font-display text-3xl font-bold text-[#0B1324] tabular-nums">
                        {formatPKR(plan.price)}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                      {plan.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#0B1324]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[#0B63F6] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(planMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Request on WhatsApp</span>
                  </a>
                </article>
              );
            })}
          </div>

          {/* Verification & Bank Authorization Terms */}
          <div className="mt-12 rounded-2xl border border-[#D8E0EC] bg-white p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5 text-[#0B63F6] mb-3">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                    Verification &amp; Compliance
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0B1324]">
                  Bank Authorization &amp; Verification Terms
                </h2>

                <ul className="mt-5 space-y-3">
                  {AUTHORIZATION_TERMS.map((term) => (
                    <li
                      key={term}
                      className="flex items-start gap-3 text-sm text-[#475569] leading-relaxed"
                    >
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[#0B63F6] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-[#071428] p-6 text-white">
                <Building2 className="h-6 w-6 text-[#0B63F6]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold">
                  Activate Fleet or Bank Access
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Speak directly with our corporate coordination desk on
                  WhatsApp.
                </p>
                <a
                  href={corporateWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message Corporate Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
