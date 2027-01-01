"use client";

import { useState } from "react";
import {
  ShieldAlert,
  Navigation,
  Power,
  Radar,
  Headphones,
  Clock,
  Lock,
  Smartphone,
} from "lucide-react";

const GUARANTEES = [
  {
    icon: Headphones,
    title: "24/7 Control Room Dispatch",
    detail: "Live human operators monitoring tamper, geofence, and SOS events.",
  },
  {
    icon: Power,
    title: "Conditional Engine Control",
    detail: "Verified remote immobilization coordinated safely with control room.",
  },
  {
    icon: Smartphone,
    title: "Web Portal & Mobile App",
    detail: "Multi-layer live maps, ignition alerts, and downloadable trip logs.",
  },
  {
    icon: ShieldAlert,
    title: "Verified Recovery Protocol",
    detail: "Structured on-ground recovery coordination with Police 15 / FIR.",
  },
];

export function ControlRoomPreview() {
  const [engineLocked, setEngineLocked] = useState(false);

  return (
    <section className="bg-[#071428] text-white py-16 lg:py-24 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B63F6]">
            24/7 Command Infrastructure
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Live Telemetry &amp; Control Room
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Real-time vehicle visibility backed by dedicated operators across
            Pakistan.
          </p>
        </div>

        {/* Asymmetric Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Realistic Dark Tracking Dashboard Mockup (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0E2240] overflow-hidden flex flex-col">
            {/* Top Hardware Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#071428]/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                <span className="text-xs font-semibold tracking-wide text-slate-200">
                  RMT LIVE TELEMETRY · VEH-4092 (EXECUTIVE)
                </span>
              </div>
              <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                GPS/GSM LOCK · 98% SIGNAL
              </span>
            </div>

            {/* Schematic Dark Map Area */}
            <div className="relative flex-1 min-h-[260px] bg-[#081933] p-5 overflow-hidden">
              {/* Subtle Architectural Road Lines (SVG) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 280"
                className="absolute inset-0 h-full w-full opacity-35"
                fill="none"
              >
                <path
                  d="M0 220 Q 160 190 290 140 T 600 60"
                  stroke="#0B63F6"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M40 0 L 180 280 M 320 0 L 420 280 M 0 90 L 600 120"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <circle
                  cx="305"
                  cy="132"
                  r="62"
                  stroke="#0B63F6"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  fill="#0B63F6"
                  fillOpacity="0.06"
                />
              </svg>

              {/* Geofence Badge */}
              <div className="relative z-10 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#071428]/90 px-3 py-1.5 text-xs text-slate-200">
                <Radar className="h-3.5 w-3.5 text-[#0B63F6]" aria-hidden="true" />
                <span>Geofence: City + Province Active</span>
              </div>

              {/* Live Vehicle Pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0B63F6] text-white shadow-lg shadow-[#0B63F6]/40 ring-4 ring-[#0B63F6]/25">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="mt-2 rounded-md border border-white/15 bg-[#071428]/95 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
                  {engineLocked ? "0 km/h · Immobilized" : "68 km/h · Moving"}
                </div>
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="absolute bottom-4 inset-x-5 z-10 grid grid-cols-3 gap-2.5">
                <div className="rounded-lg border border-white/10 bg-[#071428]/90 px-3 py-2">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Ignition
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    {engineLocked ? "OFF (Cut)" : "ON · Active"}
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#071428]/90 px-3 py-2">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Battery
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-white tabular-nums">
                    13.8V · Secure
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#071428]/90 px-3 py-2">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">
                    Last Sync
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-white tabular-nums">
                    <Clock className="h-3 w-3 text-[#0B63F6]" aria-hidden="true" />
                    2s ago
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Engine Kill Toggle Preview */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 bg-[#071428]/80 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 text-[#0B63F6]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Engine Kill / Release Control (Preview)
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Conditional remote immobilization via verified control room
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEngineLocked((prev) => !prev)}
                aria-pressed={engineLocked}
                className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  engineLocked
                    ? "bg-red-600/90 text-white hover:bg-red-600"
                    : "bg-[#0B63F6] text-white hover:bg-blue-600"
                }`}
              >
                <Power className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{engineLocked ? "Release Engine" : "Test Engine Kill"}</span>
              </button>
            </div>
          </div>

          {/* Right: 4 Operational Guarantees (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0E2240]/70 p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071428] border border-white/10 text-[#0B63F6]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
