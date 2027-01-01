import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { ServicePoliciesTabs } from "@/components/ServicePoliciesTabs";

export const metadata: Metadata = {
  title: "Service SOPs & Transparent Charges",
  description:
    "Official Route Master Trackers (RMT) service policies covering Recovery Assistance, Redo/Recheck (NR cases), Device Transfer, Ownership Change, and Outstation Installation.",
  alternates: {
    canonical: "/service-policies",
  },
};

export default function ServicePoliciesPage() {
  const supportWhatsAppHref = buildWhatsAppUrl(
    "Salam RMT, I have a question regarding your Service SOPs / Transfer / Recovery policy."
  );

  return (
    <div className="bg-[#F6F8FB]">
      {/* Page Header */}
      <section className="bg-[#071428] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
            Standard Operating Procedures
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            Service Policies &amp; Charges
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Clear, upfront operational terms for recovery dispatch, NR
            diagnostics, device transfers, and outstation installations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <ServicePoliciesTabs />

          {/* Quick Charge Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[#D8E0EC] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Recovery (Within City)
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1324] tabular-nums">
                PKR 25,000/-
              </p>
            </div>
            <div className="rounded-xl border border-[#D8E0EC] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Recovery (Out of City)
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1324] tabular-nums">
                PKR 35,000/-
              </p>
            </div>
            <div className="rounded-xl border border-[#D8E0EC] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Device Transfer
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1324] tabular-nums">
                PKR 3,000/-
              </p>
            </div>
            <div className="rounded-xl border border-[#D8E0EC] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Ownership Change
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#0B1324] tabular-nums">
                PKR 5,000/-
              </p>
            </div>
          </div>

          {/* Support CTA */}
          <div className="rounded-2xl bg-[#071428] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
            <div>
              <h2 className="font-display text-xl font-bold">
                Need Clarification on a Service Case?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Connect with our 24/7 Control Room &amp; Customer Care desk on
                WhatsApp.
              </p>
            </div>
            <a
              href={supportWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Customer Care</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
