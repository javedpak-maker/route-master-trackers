"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Salam RMT, I want to inquire about GPS tracker installation."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Route Master Trackers on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#071428]/25 ring-1 ring-white/15 transition-transform hover:scale-[1.03] hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
      </span>
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp RMT</span>
    </a>
  );
}
