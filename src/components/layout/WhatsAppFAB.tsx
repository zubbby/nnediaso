import { MessageCircle } from "lucide-react";
import { hospitalData } from "../../data/hospitalData";

export function WhatsAppFAB() {
  return (
    <a
      href={hospitalData.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-toast inline-flex items-center gap-2 rounded-full bg-emeraldSoft-600 px-5 py-3 text-sm font-semibold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-emeraldSoft-500"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="absolute -inset-1 animate-ping rounded-full border border-emeraldSoft-500/60" />
      <MessageCircle className="relative z-10 h-5 w-5" />
      <span className="relative z-10 hidden sm:inline">Chat with us</span>
    </a>
  );
}
