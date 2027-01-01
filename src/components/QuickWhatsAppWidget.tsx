"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, formatPKR } from "@/config/site";

interface QuickWhatsAppWidgetProps {
  packageName: string;
  price: number;
  amc: number;
}

export function QuickWhatsAppWidget({
  packageName,
  price,
  amc,
}: QuickWhatsAppWidgetProps) {
  const [vehicleModel, setVehicleModel] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Salam RMT, I want to book ${packageName} (Price: ${formatPKR(
        price
      )}, AMC: ${formatPKR(amc)}).`,
      vehicleModel.trim() ? `Vehicle: ${vehicleModel.trim()}` : null,
      city.trim() ? `City: ${city.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      "Please share installation schedule.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 pt-5 border-t border-[#D8E0EC] space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
        Quick Installation Request
      </p>
      <div>
        <label htmlFor="quick-vehicle" className="sr-only">
          Vehicle Make and Model
        </label>
        <input
          id="quick-vehicle"
          type="text"
          value={vehicleModel}
          onChange={(e) => setVehicleModel(e.target.value)}
          placeholder="Vehicle Make / Model (e.g. Corolla 2024)"
          required
          className="w-full min-h-[44px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="quick-city" className="sr-only">
            City
          </label>
          <input
            id="quick-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (e.g. Lahore)"
            required
            className="w-full min-h-[44px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="quick-phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="quick-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone (03XX-XXXXXXX)"
            required
            className="w-full min-h-[44px] rounded-xl border border-[#D8E0EC] bg-[#F6F8FB] px-3.5 py-2.5 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#0B63F6] focus:bg-white focus:outline-none tabular-nums"
          />
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#16A34A] bg-[#16A34A]/10 px-4 py-2.5 text-sm font-semibold text-[#15803D] transition-colors hover:bg-[#16A34A] hover:text-white cursor-pointer"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Send Booking Details on WhatsApp</span>
      </button>
    </form>
  );
}
