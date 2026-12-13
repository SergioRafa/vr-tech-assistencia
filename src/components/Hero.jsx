import {
  MapPin,
  ShieldCheck,
  Zap,
  MessageCircle,
  SlidersHorizontal,
  Home,
  Wrench,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-10 pb-14 sm:pt-16 sm:pb-20">
      {/* Brilho sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          {/* Badge de localização */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            <span>
              Atendimento em {siteConfig.city} - {siteConfig.state} ({siteConfig.baseNeighborhood} e região)
            </span>
          </div>

          {/* Título Principal */}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
            Seu PC ou notebook{" "}
            <span className="text-cyan-400">rápido, limpo e confiável</span>{" "}
            novamente.
          </h1>

          {/* Subtítulo */}
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
            Manutenção preventiva, upgrade de SSD e memória RAM, formatação com
            backup seguro e montagem sob medida com{" "}
            <strong className="font-semibold text-white">
              {siteConfig.ownerName}
            </strong>
            . Diagnóstico claro e sem surpresas no orçamento.
          </p>

          {/* Botões de Ação (Mobile-First: empilhados no celular, lado a lado em telas maiores) */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Falar Direto no WhatsApp</span>
            </a>

            <a
              href="#orcamento"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-base font-semibold text-slate-100 transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
              <span>Montar Pré-Orçamento</span>
            </a>
          </div>

          {/* Modalidades de Atendimento */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <Home className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold text-white">
                  {siteConfig.serviceModes[0].title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {siteConfig.serviceModes[0].description}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <p className="text-sm font-semibold text-white">
                  {siteConfig.serviceModes[1].title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                  {siteConfig.serviceModes[1].description}
                </p>
              </div>
            </div>
          </div>

          {/* Pilares de Confiança */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Backup seguro dos seus arquivos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-cyan-400" />
              Agilidade na entrega
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}