import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-400 sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Orçamento WhatsApp</span>
    </a>
  );
}