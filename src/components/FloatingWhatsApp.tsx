import React from "react";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/966500000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[#25D366]/30 transition-all duration-300 group flex items-center justify-center animate-in zoom-in slide-in-from-bottom-8 fill-mode-both delay-1000"
      aria-label="تواصل معنا عبر واتساب"
      data-testid="link-floating-whatsapp"
    >
      <MessageCircle className="w-6 h-6 md:w-8 md:h-8 group-hover:animate-pulse" />
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-bold py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        تحدث معنا الآن
      </span>
    </a>
  );
}