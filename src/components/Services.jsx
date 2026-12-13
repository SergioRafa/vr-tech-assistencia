import {
  Cpu,
  HardDriveDownload,
  Wind,
  PcCase,
  Wrench,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { servicesData } from "../data/servicesData";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const iconMap = {
  Cpu,
  HardDriveDownload,
  Wind,
  PcCase,
  Wrench,
};

export default function Services() {
  return (
    <section id="servicos" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-cyan-400 uppercase">
            Soluções Técnicas
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Serviços para deixar sua máquina no máximo desempenho
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Atendimento especializado para notebooks e computadores de mesa,
            seja para trabalho, estudos ou jogos.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.iconName] || Wrench;
            const serviceMessage = `Olá, ${siteConfig.ownerName}! Gostaria de um orçamento para *${service.title}*.`;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition-all hover:border-cyan-500/40 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/25">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    {service.badge && (
                      <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(serviceMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-950/60 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <span>Solicitar este serviço</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}