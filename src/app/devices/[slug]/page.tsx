import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Check,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Radio,
  Smartphone,
  Headphones,
  ArrowRight,
  Award,
  Wrench,
  Receipt,
} from "lucide-react";
import {
  PACKAGES,
  getPackageBySlug,
  getRelatedPackages,
} from "@/data/packages";
import { siteConfig, buildWhatsAppUrl, formatPKR } from "@/config/site";
import { QuickWhatsAppWidget } from "@/components/QuickWhatsAppWidget";

interface DevicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: DevicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return { title: "Device Not Found" };
  }

  return {
    title: `${pkg.name} — ${formatPKR(pkg.price)} (Tax Included)`,
    description: `${pkg.name} (${pkg.type}) at ${formatPKR(
      pkg.price
    )} with AMC ${formatPKR(pkg.amc)}. ${pkg.shortDesc}`,
    alternates: {
      canonical: `/devices/${pkg.slug}`,
    },
    openGraph: {
      title: `${pkg.name} | ${siteConfig.companyName}`,
      description: `${pkg.shortDesc} Price: ${formatPKR(
        pkg.price
      )} (Tax Included), AMC: ${formatPKR(pkg.amc)}.`,
      url: `${siteConfig.url}/devices/${pkg.slug}`,
      images: [
        {
          url: pkg.image,
          width: 1200,
          height: 675,
          alt: pkg.name,
        },
      ],
    },
  };
}

const INCLUDED_ALL = [
  { icon: Radio, label: "Real-Time GPS/GSM System" },
  { icon: Headphones, label: "24/7 Control Room Support" },
  { icon: Smartphone, label: "Web Portal & Mobile App" },
  { icon: ShieldCheck, label: "Tax-Included Transparent Tariff" },
];

export default async function DeviceDetailPage({ params }: DevicePageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const related = getRelatedPackages(pkg.slug, 3);
  const directWhatsAppHref = buildWhatsAppUrl(
    `Salam RMT, I want to book ${pkg.name} (Price: ${formatPKR(
      pkg.price
    )}, AMC: ${formatPKR(pkg.amc)}). Please share installation details.`
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.name,
    description: pkg.shortDesc,
    image: `${siteConfig.url}${pkg.image}`,
    brand: {
      "@type": "Brand",
      name: siteConfig.companyName,
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/devices/${pkg.slug}`,
      priceCurrency: "PKR",
      price: pkg.price,
      availability: "https://schema.org/InStock",
      priceValidUntil: "2027-12-31",
      seller: {
        "@type": "Organization",
        name: siteConfig.companyName,
      },
    },
  };

  return (
    <div className="bg-[#F6F8FB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#D8E0EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-[#475569]">
            <Link href="/" className="hover:text-[#0B63F6] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <Link
              href="/packages"
              className="hover:text-[#0B63F6] transition-colors"
            >
              Packages
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-semibold text-[#0B1324] truncate">
              {pkg.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Visual Card, Spec Badges, Full Verbatim Features */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center rounded-md bg-white border border-[#D8E0EC] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    {pkg.type}
                  </span>
                  {pkg.isFlagship && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#071428] px-2.5 py-1 text-xs font-semibold text-white">
                      <Award className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
                      Most Popular
                    </span>
                  )}
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1324]">
                  {pkg.name}
                </h1>
                <p className="mt-2.5 text-base text-[#475569] leading-relaxed">
                  {pkg.shortDesc}
                </p>
              </div>

              {/* Clean Device / Vehicle Visual Card */}
              <div className="overflow-hidden rounded-2xl border border-[#D8E0EC] bg-[#071428]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={pkg.image}
                    alt={`${pkg.name} vehicle tracking hardware`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#071428] text-white">
                  <div className="p-3.5 sm:p-4">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      Vehicle Fit
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold">
                      {pkg.vehicleType}
                    </p>
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      Installation
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold">
                      {pkg.installation}
                    </p>
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      Tax Status
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#25D366]">
                      Tax Included
                    </p>
                  </div>
                </div>
              </div>

              {/* Complete Checklist of Verbatim Features */}
              <div className="rounded-2xl border border-[#D8E0EC] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#D8E0EC]">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0B1324]">
                      Complete Package Features
                    </h2>
                    <p className="mt-1 text-xs text-[#475569]">
                      Official included capabilities for {pkg.name}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F6F8FB] border border-[#D8E0EC] px-3 py-1 text-xs font-semibold text-[#0B1324] tabular-nums">
                    {pkg.features.length} Features
                  </span>
                </div>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#0B1324]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B63F6]/10 text-[#0B63F6]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Sticky Conversion Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-[#D8E0EC] bg-white p-6 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B63F6]/10 px-3 py-1 text-xs font-semibold text-[#0B63F6]">
                    <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
                    Tax Included
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    {pkg.installation}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-5 border-b border-[#D8E0EC]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Package Price
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-[#0B1324] tabular-nums">
                      {formatPKR(pkg.price)}
                    </p>
                  </div>
                  <div className="border-l border-[#D8E0EC] pl-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Annual AMC
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#0B1324] tabular-nums">
                      {formatPKR(pkg.amc)}
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <p className="mt-2.5 text-center text-xs text-[#475569]">
                    Instant response from RMT booking desk · No hidden taxes
                  </p>
                </div>

                {/* Compact 3-Field Quick WhatsApp Booking Widget */}
                <QuickWhatsAppWidget
                  packageName={pkg.name}
                  price={pkg.price}
                  amc={pkg.amc}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Included Across All RMT Packages Bar */}
      <section className="bg-[#071428] text-white py-8 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-4">
            Included Across All RMT Packages
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INCLUDED_ALL.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-200"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#0B63F6]"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Devices */}
      <section className="py-14 lg:py-16 bg-[#F6F8FB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1324]">
              Related Tracking Packages
            </h2>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B63F6] hover:text-[#071428]"
            >
              <span>All 9 Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/devices/${item.slug}`}
                className="group rounded-2xl border border-[#D8E0EC] bg-white p-5 transition-all hover:border-[#0B63F6]/40 hover:shadow-md"
              >
                <span className="inline-block rounded bg-[#F6F8FB] border border-[#D8E0EC] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                  {item.type}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B1324] group-hover:text-[#0B63F6] transition-colors">
                  {item.name}
                </h3>
                <div className="mt-3 flex items-baseline justify-between border-t border-[#D8E0EC]/70 pt-3">
                  <span className="font-display text-xl font-bold text-[#0B1324] tabular-nums">
                    {formatPKR(item.price)}
                  </span>
                  <span className="text-xs text-[#475569] tabular-nums">
                    AMC {formatPKR(item.amc)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
