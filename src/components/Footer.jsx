import { Cpu, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 pt-12 pb-24 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Coluna 1: Marca */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/30">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-white">{siteConfig.brandName}</p>
                <p className="text-xs text-slate-400">
                  {siteConfig.ownerName} — {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Soluções rápidas e transparentes em hardware, formatação e
              upgrades para residências e pequenas empresas em{" "}
              {siteConfig.city} - {siteConfig.state}.
            </p>
          </div>

          {/* Coluna 2: Área de Atendimento */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>Área de Atendimento</span>
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
              {siteConfig.coverageAreas.join(" • ")}.
            </p>
          </div>

          {/* Coluna 3: Horário e Contato */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Clock className="h-4 w-4 text-cyan-400" />
              <span>Horário e Contato</span>
            </h3>
            <p className="mt-3 text-xs text-slate-400 sm:text-sm">
              {siteConfig.businessHours}
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/30 transition-colors hover:bg-emerald-500/25"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp: {siteConfig.whatsapp.displayPhone}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500">
          © {currentYear} {siteConfig.brandName} • {siteConfig.ownerName}. Todos
          os direitos reservados.
        </div>
      </div>
    </footer>
  );
}