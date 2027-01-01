"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Check, ArrowRight, MessageCircle, Award } from "lucide-react";
import {
  PACKAGES,
  PACKAGE_FILTERS,
  type PackageCategory,
  type TrackerPackage,
} from "@/data/packages";
import { buildWhatsAppUrl, formatPKR } from "@/config/site";

interface PackageShowcaseProps {
  initialFilter?: "All" | PackageCategory;
  heading?: string;
  subheading?: string;
  showCompareLink?: boolean;
}

export function PackageShowcase({
  initialFilter = "All",
  heading = "Vehicle Tracking Packages",
  subheading = "Transparent PKR pricing with taxes included and 24/7 control room coverage.",
  showCompareLink = true,
}: PackageShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | PackageCategory>(
    PACKAGE_FILTERS.includes(initialFilter) ? initialFilter : "All"
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlFilter = params.get("filter");
    if (
      urlFilter &&
      PACKAGE_FILTERS.includes(urlFilter as "All" | PackageCategory)
    ) {
      setActiveFilter(urlFilter as "All" | PackageCategory);
    }
  }, []);

  const filteredPackages = useMemo(() => {
    if (activeFilter === "All") return PACKAGES;
    return PACKAGES.filter((pkg) => pkg.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="packages" className="py-16 lg:py-24 bg-[#F6F8FB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1324]">
              {heading}
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">{subheading}</p>
          </div>
          {showCompareLink && (
            <Link
              href="/packages#comparison"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0B63F6] hover:text-[#071428] transition-colors shrink-0"
            >
              <span>Side-by-Side Comparison Matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Single-Row Scrollable Accessible Tablist */}
        <div
          role="tablist"
          aria-label="Filter tracking packages by category"
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 mb-8 border-b border-[#D8E0EC]"
        >
          {PACKAGE_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`relative flex-none min-h-[44px] px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer rounded-t-lg ${
                  isSelected
                    ? "text-[#0B63F6]"
                    : "text-[#475569] hover:text-[#0B1324]"
                }`}
              >
                {filter}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-[3px] bg-[#0B63F6] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Package Cards Grid */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ pkg }: { pkg: TrackerPackage }) {
  const orderMessage = `Salam RMT, I want to book ${pkg.name} (Price: ${formatPKR(
    pkg.price
  )}, AMC: ${formatPKR(pkg.amc)}). Please share installation details.`;

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl bg-white border transition-all duration-200 hover:shadow-lg hover:shadow-[#071428]/5 ${
        pkg.isFlagship
          ? "border-[#0B63F6] ring-1 ring-[#0B63F6]/20"
          : "border-[#D8E0EC] hover:border-slate-300"
      }`}
    >
      <div className="p-6">
        {/* Top Row: Type & Flagship Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center rounded-md bg-[#F6F8FB] border border-[#D8E0EC] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
            {pkg.type}
          </span>
          {pkg.isFlagship && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#071428] px-2.5 py-1 text-[11px] font-semibold text-white">
              <Award className="h-3 w-3 text-[#0B63F6]" aria-hidden="true" />
              Flagship
            </span>
          )}
        </div>

        {/* Package Name */}
        <h3 className="font-display text-xl font-bold text-[#0B1324] group-hover:text-[#0B63F6] transition-colors">
          <Link href={`/devices/${pkg.slug}`} className="focus:outline-none">
            {pkg.name}
          </Link>
        </h3>

        {/* Pricing Block */}
        <div className="mt-4 pt-4 border-t border-[#D8E0EC]/70">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                Package Price
              </p>
              <p className="font-display text-2xl font-bold text-[#0B1324] tabular-nums mt-0.5">
                {formatPKR(pkg.price)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                Annual AMC
              </p>
              <p className="text-sm font-semibold text-[#0B1324] tabular-nums mt-1">
                {formatPKR(pkg.amc)}
              </p>
            </div>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0B63F6]">
            <span>Tax Included</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#475569]">{pkg.installation}</span>
          </div>
        </div>

        {/* 4 Key Features */}
        <ul className="mt-5 space-y-2.5">
          {pkg.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#475569]"
            >
              <Check
                className="h-4 w-4 shrink-0 text-[#0B63F6] mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card Actions */}
      <div className="p-6 pt-0 flex flex-col gap-2.5">
        <a
          href={buildWhatsAppUrl(orderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </a>
        <Link
          href={`/devices/${pkg.slug}`}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-4 py-2.5 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-white hover:border-[#0B63F6]/40 hover:text-[#0B63F6]"
        >
          <span>View Device Details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
