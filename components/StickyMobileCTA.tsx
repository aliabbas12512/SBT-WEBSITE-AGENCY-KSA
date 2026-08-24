"use client";

import { MessageCircle, FileText } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-ink-950/95 backdrop-blur-xl md:hidden">
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 border-r border-white/10 py-4 text-sm font-semibold text-white"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        WhatsApp
      </a>
      <a
        href="#contact"
        className="flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-brand-500 to-brand-700 py-4 text-sm font-semibold text-white"
      >
        <FileText className="h-4 w-4" />
        Get Quote
      </a>
    </div>
  );
}
