import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl, formatPKR } from "@/config/site";
import { PackageShowcase } from "@/components/PackageShowcase";

export const metadata: Metadata = {
  title: "All Vehicle Tracking Packages & Comparison",
  description:
    "Compare all 9 Route Master Trackers (RMT) GPS tracking packages for cars, motorcycles, and wireless OBD & voice monitoring. Transparent tax-included PKR pricing.",
  alternates: {
    canonical: "/packages",
  },
};

export default function PackagesPage() {
  return (
    <div className="bg-[#F6F8FB]">
      {/* Dark Architectural Page Header */}
      <section className="bg-[#071428] text-white py-14 lg:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
            Official Public Tariff · Tax Included
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            All Tracking Packages
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Compare all 9 RMT car, motorcycle, wireless OBD, and cabin voice
            packages side by side.
          </p>
        </div>
      </section>

      {/* Filterable Grid */}
      <PackageShowcase
        heading="Filter by Vehicle & Device Type"
        subheading="Select a category to narrow down your ideal GPS/GSM tracker."
        showCompareLink={false}
      />

      {/* Sticky-Header Side-by-Side Comparison Matrix */}
      <section
        id="comparison"
        className="pb-20 pt-6 bg-[#F6F8FB]"
        aria-labelledby="comparison-table-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
              Technical Matrix
            </p>
            <h2
              id="comparison-table-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B1324]"
            >
              Side-by-Side Package Comparison
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Scroll horizontally on mobile to inspect every specification across
              all 9 packages.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="comparison-table-heading"
            className="rmt-table-wrap rounded-2xl border border-[#D8E0EC] bg-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63F6]"
          >
            <table className="w-full min-w-[920px] text-left text-sm">
              <caption className="sr-only">
                Comparison of all 9 Route Master Trackers packages across price,
                AMC, type, geofence, voice, engine kill, and reports
              </caption>
              <thead>
                <tr className="bg-[#071428] text-white text-xs uppercase tracking-wider">
                  <th
                    scope="col"
                    className="bg-[#071428] px-5 py-4 font-semibold border-b border-white/10"
                  >
                    Package Name
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Type
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Price (Tax Incl.)
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Annual AMC
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Geofence
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Voice
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Engine Kill
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10"
                  >
                    Reports
                  </th>
                  <th
                    scope="col"
                    className="bg-[#071428] px-4 py-4 font-semibold border-b border-white/10 text-right"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8E0EC]">
                {PACKAGES.map((pkg) => (
                  <tr
                    key={pkg.slug}
                    className={`transition-colors hover:bg-[#F6F8FB] ${
                      pkg.isFlagship ? "bg-[#0B63F6]/[0.03]" : "bg-white"
                    }`}
                  >
                    <th
                      scope="row"
                      className={`px-5 py-4 font-display font-bold text-[#0B1324] whitespace-nowrap border-r border-[#D8E0EC]/60 ${
                        pkg.isFlagship ? "bg-[#F4F8FF]" : "bg-white"
                      }`}
                    >
                      <Link
                        href={`/devices/${pkg.slug}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#0B63F6] transition-colors"
                      >
                        <span>{pkg.name}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-slate-400"
                          aria-hidden="true"
                        />
                      </Link>
                      {pkg.isFlagship && (
                        <span className="ml-2 inline-block rounded bg-[#071428] px-1.5 py-0.5 text-[10px] font-semibold text-white align-middle">
                          Popular
                        </span>
                      )}
                    </th>
                    <td className="px-4 py-4 text-[#475569] whitespace-nowrap">
                      {pkg.type}
                    </td>
                    <td className="px-4 py-4 font-semibold text-[#0B1324] tabular-nums whitespace-nowrap">
                      {formatPKR(pkg.price)}
                    </td>
                    <td className="px-4 py-4 font-medium text-[#475569] tabular-nums whitespace-nowrap">
                      {formatPKR(pkg.amc)}
                    </td>
                    <td className="px-4 py-4 text-[#0B1324] whitespace-nowrap">
                      {pkg.comparison.geofence}
                    </td>
                    <td className="px-4 py-4 text-[#475569] whitespace-nowrap">
                      {pkg.comparison.voice}
                    </td>
                    <td className="px-4 py-4 text-[#475569] whitespace-nowrap">
                      {pkg.comparison.engineKill}
                    </td>
                    <td className="px-4 py-4 text-[#475569] whitespace-nowrap">
                      {pkg.comparison.reports}
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <a
                        href={buildWhatsAppUrl(
                          `Salam RMT, I want to book ${pkg.name} (Price: ${formatPKR(
                            pkg.price
                          )}, AMC: ${formatPKR(
                            pkg.amc
                          )}). Please share installation details.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Book</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
