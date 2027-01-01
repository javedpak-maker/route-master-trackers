"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl, formatPKR } from "@/config/site";

const VEHICLE_TYPES = ["Car", "Bike", "Fleet", "Bank-Leased"] as const;

export function ContactRequestBuilder() {
  const [clientName, setClientName] = useState("");
  const [vehicleType, setVehicleType] =
    useState<(typeof VEHICLE_TYPES)[number]>("Car");
  const [vehicleModel, setVehicleModel] = useState("");
  const [city, setCity] = useState("");
  const [preferredPackage, setPreferredPackage] = useState(
    PACKAGES[6].name // Default to Flagship RMT Executive Ownership
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Salam RMT, I would like to request a vehicle tracker installation:",
      `• Client Name: ${clientName.trim()}`,
      `• Vehicle Type: ${vehicleType}`,
      `• Vehicle Make/Model: ${vehicleModel.trim()}`,
      `• City: ${city.trim()}`,
      `• Preferred Package: ${preferredPackage}`,
      "Please share available technician timing and confirmation.",
    ].join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#D8E0EC] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-[#0B1324]">
          Installation Request Builder
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Fill in your vehicle details to open a structured WhatsApp booking
          message.
        </p>
      </div>

      {/* Client Name */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2"
        >
          Client Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          placeholder="Your full name"
          className="w-full min-h-[46px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none"
        />
      </div>

      {/* Vehicle Type Segmented Selector */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
          Vehicle Type
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {VEHICLE_TYPES.map((type) => {
            const active = vehicleType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setVehicleType(type)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-[#0B63F6] bg-[#0B63F6] text-white"
                    : "border-[#D8E0EC] bg-[#F6F8FB] text-[#0B1324] hover:bg-white"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vehicle Make/Model & City */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-model"
            className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2"
          >
            Vehicle Make / Model
          </label>
          <input
            id="contact-model"
            type="text"
            required
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder="e.g. Honda Civic 2023 / CD-70"
            className="w-full min-h-[46px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-city"
            className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2"
          >
            City
          </label>
          <input
            id="contact-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Karachi, Lahore, Islamabad"
            className="w-full min-h-[46px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-4 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Preferred Package Dropdown */}
      <div>
        <label
          htmlFor="contact-package"
          className="block text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2"
        >
          Preferred Package
        </label>
        <select
          id="contact-package"
          value={preferredPackage}
          onChange={(e) => setPreferredPackage(e.target.value)}
          className="w-full min-h-[46px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-4 py-2.5 text-sm text-[#0B1324] focus:border-[#0B63F6] focus:bg-white focus:outline-none"
        >
          {PACKAGES.map((pkg) => (
            <option
              key={pkg.slug}
              value={`${pkg.name} (${formatPKR(pkg.price)} | AMC ${formatPKR(
                pkg.amc
              )})`}
            >
              {pkg.name} — {formatPKR(pkg.price)} (AMC {formatPKR(pkg.amc)})
            </option>
          ))}
          <option value="Corporate / Bank-Leased — Web Portal + Mobile App (PKR 6,000/-)">
            Corporate / Bank-Leased — Web Portal + Mobile App (PKR 6,000/-)
          </option>
          <option value="Corporate / Bank-Leased — Web Portal Only (PKR 3,000/-)">
            Corporate / Bank-Leased — Web Portal Only (PKR 3,000/-)
          </option>
          <option value="Corporate / Bank-Leased — Mobile App Only (PKR 3,000/-)">
            Corporate / Bank-Leased — Mobile App Only (PKR 3,000/-)
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#15803D] cursor-pointer"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Send Request on WhatsApp</span>
      </button>
    </form>
  );
}
