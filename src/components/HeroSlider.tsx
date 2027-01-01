"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  ArrowRight,
  Car,
  Bike,
  Cpu,
  Radio,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

interface HeroSlide {
  id: string;
  telemetryTag: string;
  category: string;
  headlineLines: [string, string];
  subheading: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  ctaLabel: string;
  whatsappMessage: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "executive",
    telemetryTag: "GPS/GSM LIVE · 24/7 CONTROL ROOM",
    category: "Cars & Executive Security",
    headlineLines: ["Smart Tracking.", "Secure Tomorrow."],
    subheading:
      "Real-time GPS/GSM protection, remote engine control, and 24/7 control room response.",
    image: "/images/hero-executive-car.jpg",
    imageAlt: "Executive black sedan protected by Route Master Trackers",
    ctaHref: "/packages?filter=Car+Ownership",
    ctaLabel: "View Car Packages",
    whatsappMessage:
      "Salam RMT, I want to book a Car GPS tracking package. Please share details.",
  },
  {
    id: "bikes",
    telemetryTag: "MOTORCYCLE SECURITY · TAX INCLUDED",
    category: "Motorcycles",
    headlineLines: ["Complete Security", "for Your Bike."],
    subheading:
      "Starting from PKR 9,000 (Tax Included) with engine kill/release and instant alerts.",
    image: "/images/hero-motorcycle.jpg",
    imageAlt: "Motorcycle protected by RMT Bike GPS tracker",
    ctaHref: "/packages?filter=Bikes",
    ctaLabel: "Explore Bike Trackers",
    whatsappMessage:
      "Salam RMT, I want to book a Bike GPS tracker (starting PKR 9,000). Please share details.",
  },
  {
    id: "obd",
    telemetryTag: "OBD-II WIRELESS · ONE-WAY VOICE",
    category: "Wireless OBD & Voice",
    headlineLines: ["Plug & Play.", "Zero Wire Cutting."],
    subheading:
      "Wireless OBD tracking with one-way cabin voice monitoring and instant tamper alerts.",
    image: "/images/hero-obd-wireless.jpg",
    imageAlt: "Wireless OBD-II GPS tracker plugged into vehicle port",
    ctaHref: "/packages?filter=Wireless+OBD+%26+Voice",
    ctaLabel: "View Wireless OBD",
    whatsappMessage:
      "Salam RMT, I am interested in the Wireless OBD / Voice GPS tracker. Please share details.",
  },
  {
    id: "fleet",
    telemetryTag: "CORPORATE FLEETS · BANK-LEASED ACCESS",
    category: "Corporate & Bank-Leased",
    headlineLines: ["Built for Fleets", "& Financed Vehicles."],
    subheading:
      "Dedicated Web Portal and Mobile App access with full trip, idle, and stop analytics.",
    image: "/images/hero-fleet-highway.jpg",
    imageAlt: "Corporate vehicles and logistics fleet monitored on highway",
    ctaHref: "/corporate-bank-leased",
    ctaLabel: "Corporate & Bank Plans",
    whatsappMessage:
      "Salam RMT, I need Web/App access for my corporate fleet or bank-leased vehicle.",
  },
];

const SLIDE_DURATION_MS = 6500;

export function HeroSlider() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [finderVehicle, setFinderVehicle] = useState<"car" | "bike" | "obd">("car");
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [activeIndex, nextSlide]);

  const current = SLIDES[activeIndex];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const handleFinderGo = () => {
    const map: Record<"car" | "bike" | "obd", string> = {
      car: "/packages?filter=Car+Ownership",
      bike: "/packages?filter=Bikes",
      obd: "/packages?filter=Wireless+OBD+%26+Voice",
    };
    router.push(map[finderVehicle]);
  };

  const finderWhatsAppHref = buildWhatsAppUrl(
    `Salam RMT, I am looking for a ${
      finderVehicle === "car"
        ? "Car GPS Tracker"
        : finderVehicle === "bike"
          ? "Motorcycle GPS Tracker"
          : "Wireless OBD / Voice GPS Tracker"
    }. Please recommend the best package.`
  );

  return (
    <section
      aria-label="Featured Vehicle Security Solutions"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-[#071428] text-white"
    >
      {/* Background Image Cross-Fade + Ken Burns (All 4 slides preloaded, zero blank frame) */}
      <div className="relative min-h-[640px] lg:min-h-[700px] flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          {SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isCurrent ? 1 : 0,
                  scale: isCurrent ? 1.05 : 1,
                }}
                transition={{
                  opacity: { duration: 0.75, ease: "easeInOut" },
                  scale: {
                    duration: isCurrent ? SLIDE_DURATION_MS / 1000 : 0.4,
                    ease: "linear",
                  },
                }}
                aria-hidden={!isCurrent}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            );
          })}
          {/* Moody Obsidian Gradient Overlay (>7:1 contrast on left) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071428]/95 via-[#071428]/80 to-[#071428]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071428] via-transparent to-[#071428]/30" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10 lg:pt-24 lg:pb-12 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Glassmorphic Telemetry Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0E2240]/80 px-3.5 py-1.5 backdrop-blur-md mb-6">
                  <Radio
                    className="h-3.5 w-3.5 text-[#0B63F6]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-100">
                    {current.telemetryTag}
                  </span>
                </div>

                {/* Masked Line-by-Line Headline Reveal */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.06]">
                  {current.headlineLines.map((line, idx) => (
                    <span key={line} className="block overflow-hidden">
                      <motion.span
                        className="block"
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                {/* Concise Subheading */}
                <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-100 leading-relaxed">
                  {current.subheading}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildWhatsAppUrl(current.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <Link
                    href={current.ctaHref}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Anchored Bar: Slide Controls + Quick Package Finder */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            {/* Progress Bars & Prev/Next Arrows */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#071428]/70 text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#071428]/70 text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="ml-2 text-xs font-medium text-slate-300 tabular-nums">
                  0{activeIndex + 1} / 0{SLIDES.length}
                </span>
              </div>

              <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
                {SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Go to slide ${idx + 1}: ${slide.category}`}
                      onClick={() => setActiveIndex(idx)}
                      className="group relative h-8 flex items-center cursor-pointer"
                    >
                      <span className="relative block h-1 w-12 sm:w-16 overflow-hidden rounded-full bg-white/20">
                        {isCurrent && (
                          <motion.span
                            key={`progress-${activeIndex}`}
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{
                              duration: SLIDE_DURATION_MS / 1000,
                              ease: "linear",
                            }}
                            className="absolute inset-y-0 left-0 bg-[#0B63F6]"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Anchored Quick Package Finder */}
            <div className="w-full lg:w-auto rounded-2xl border border-white/15 bg-[#0E2240]/90 p-3.5 sm:p-4 backdrop-blur-md shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex items-center gap-1.5 rounded-xl bg-[#071428]/80 p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setFinderVehicle("car")}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      finderVehicle === "car"
                        ? "bg-[#0B63F6] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Car className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Car</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFinderVehicle("bike")}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      finderVehicle === "bike"
                        ? "bg-[#0B63F6] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Bike className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bike</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFinderVehicle("obd")}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      finderVehicle === "obd"
                        ? "bg-[#0B63F6] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Wireless OBD</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFinderGo}
                    className="flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#071428] transition-colors hover:bg-slate-100"
                  >
                    <span>Find Package</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={finderWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask on WhatsApp for selected vehicle"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16A34A] text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
