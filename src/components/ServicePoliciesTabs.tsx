"use client";

import { useState } from "react";
import {
  ShieldAlert,
  RefreshCw,
  ArrowLeftRight,
  MapPin,
  Check,
  AlertTriangle,
} from "lucide-react";

interface PolicyTab {
  id: string;
  label: string;
  icon: typeof ShieldAlert;
  heading: string;
  summary: string;
  charges?: { label: string; amount: string }[];
  bullets: string[];
  note: string;
}

const POLICY_TABS: PolicyTab[] = [
  {
    id: "recovery",
    label: "Recovery & Damage SOP",
    icon: ShieldAlert,
    heading: "Recovery Assistance & Hardware Damage SOP",
    summary:
      "Structured on-ground recovery protocol and transparent hardware damage responsibility.",
    charges: [
      { label: "On-Ground Assistance (Within City)", amount: "PKR 25,000/-" },
      { label: "On-Ground Assistance (Out of City)", amount: "PKR 35,000/-" },
    ],
    bullets: [
      "Immediate Police 15 call and official FIR registration are mandatory to initiate on-ground recovery coordination.",
      "Active GSM network signal and a paid/active RMT account status are required conditions for recovery support.",
      "On-ground recovery team mobilization is charged at PKR 25,000/- within city limits and PKR 35,000/- for out-of-city operations.",
      "Hardware replacement due to water ingress, fire, burn, physical tampering, or negligent damage is payable by the client.",
    ],
    note: "Report theft immediately to RMT 24/7 Control Room and Police 15 for fastest dispatch.",
  },
  {
    id: "redo",
    label: "Redo / Recheck (NR Cases)",
    icon: RefreshCw,
    heading: "Redo / Recheck Protocol (Not Responding Cases)",
    summary:
      "Clear diagnostic workflow whenever a tracker stops reporting telemetry.",
    bullets: [
      "Applicable when a tracking unit remains in Not Responding (NR) status continuously for more than 48 hours.",
      "Step 1: Remote R&D diagnostics and GSM/SIM health check are performed first by the control room.",
      "Step 2: If physical inspection is needed, clients may visit the nearest RMT office service point.",
      "Step 3: On-site technician dispatch for physical redo/recheck is available as a paid visit.",
    ],
    note: "Always keep your vehicle battery healthy; battery disconnection triggers immediate tamper alerts.",
  },
  {
    id: "transfer",
    label: "Transfer & Ownership",
    icon: ArrowLeftRight,
    heading: "Device Transfer & Vehicle Ownership Change",
    summary:
      "Official administrative and technical charges for hardware relocation or record updates.",
    charges: [
      { label: "Device Transfer (Vehicle to Vehicle)", amount: "PKR 3,000/-" },
      { label: "Vehicle Ownership Record Change", amount: "PKR 5,000/-" },
    ],
    bullets: [
      "Transferring an existing RMT unit from one vehicle to another is charged at PKR 3,000/- per case (removal + re-installation).",
      "Updating registered vehicle ownership records in the RMT system is charged at PKR 5,000/- per case.",
      "Original owner verification, CNIC copies, and updated vehicle documents are required for record transfer.",
      "Account dues and AMC status must be cleared before processing transfer or ownership updates.",
    ],
    note: "Never allow unauthorized electricians to remove or rewire an RMT tracker.",
  },
  {
    id: "installation",
    label: "Installation & Outstation",
    icon: MapPin,
    heading: "New Installation & Outstation Mobilization",
    summary:
      "Verification-first onboarding and advance communication for outstation deployments.",
    bullets: [
      "Complete client CNIC, contact details, and vehicle verification are completed prior to unit activation.",
      "Trained RMT technicians are dispatched on a confirmed appointment slot for concealed, clean installation.",
      "For installations outside primary city service zones, outstation travel/mobilization charges are communicated in advance.",
      "Upon completion, live GPS lock, ignition alerts, and Web/Mobile App login are tested with the client.",
    ],
    note: "Outstation charges are always approved by the client before technician dispatch.",
  },
];

export function ServicePoliciesTabs() {
  const [activeId, setActiveId] = useState(POLICY_TABS[0].id);
  const activeTab =
    POLICY_TABS.find((t) => t.id === activeId) ?? POLICY_TABS[0];

  return (
    <div>
      {/* Accessible Single-Row Horizontal Scrollable Tablist */}
      <div
        role="tablist"
        aria-label="Service policies and SOP categories"
        className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 mb-8 border-b border-[#D8E0EC]"
      >
        {POLICY_TABS.map((tab) => {
          const isSelected = tab.id === activeId;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`relative flex-none inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isSelected
                  ? "text-[#0B63F6]"
                  : "text-[#475569] hover:text-[#0B1324]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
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

      {/* Active Policy Panel */}
      <div
        role="tabpanel"
        aria-labelledby={`tab-${activeTab.id}`}
        className="rounded-2xl border border-[#D8E0EC] bg-white p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1324]">
            {activeTab.heading}
          </h2>
          <p className="mt-2 text-base text-[#475569]">{activeTab.summary}</p>
        </div>

        {/* Highlighted Charge Cards when applicable */}
        {activeTab.charges && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeTab.charges.map((charge) => (
              <div
                key={charge.label}
                className="rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  {charge.label}
                </p>
                <p className="mt-1.5 font-display text-2xl font-bold text-[#0B1324] tabular-nums">
                  {charge.amount}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Scannable SOP Bullets */}
        <ul className="mt-7 space-y-3.5">
          {activeTab.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-sm sm:text-base text-[#0B1324] leading-relaxed"
            >
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B63F6]/10 text-[#0B63F6]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Operational Callout */}
        <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] p-4 text-sm text-[#475569]">
          <AlertTriangle
            className="h-4 w-4 shrink-0 text-[#0B63F6] mt-0.5"
            aria-hidden="true"
          />
          <span>{activeTab.note}</span>
        </div>
      </div>
    </div>
  );
}
