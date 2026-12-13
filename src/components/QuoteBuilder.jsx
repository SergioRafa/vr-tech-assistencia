import { useState } from "react";
import {
  Laptop,
  Monitor,
  Check,
  MessageCircle,
  Home,
  Wrench,
  Sparkles,
} from "lucide-react";
import { servicesData } from "../data/servicesData";
import { siteConfig } from "../config/siteConfig";
import { buildQuoteWhatsAppUrl } from "../utils/whatsapp";

export default function QuoteBuilder() {
  const [deviceType, setDeviceType] = useState("Notebook");
  const [serviceMode, setServiceMode] = useState(
    siteConfig.serviceModes[0].title
  );
  const [selectedServices, setSelectedServices] = useState([
    servicesData[0].shortLabel,
  ]);
  const [notes, setNotes] = useState("");

  function toggleService(label) {
    setSelectedServices((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  }

  const whatsappHref = buildQuoteWhatsAppUrl({
    deviceType,
    selectedServices,
    serviceMode,
    notes,
  });

  return (
    <section
      id="orcamento"
      className="scroll-mt-20 border-y border-slate-800/80 bg-slate-900/40 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-400 uppercase ring-1 ring-cyan-500/25">
            <Sparkles className="h-3.5 w-3.5" />
            Triagem Inteligente
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Monte seu Pré-Orçamento em 30 segundos
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
            Selecione o tipo de equipamento e o que você precisa. O sistema
            prepara a mensagem organizada para você enviar direto no WhatsApp.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-xl sm:p-8">
          {/* Passo 1: Tipo de Equipamento */}
          <div>
            <label className="block text-sm font-bold text-white">
              1. Qual é o equipamento?
            </label>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { label: "Notebook", icon: Laptop },
                { label: "PC Desktop", icon: Monitor },
              ].map(({ label, icon: Icon }) => {
                const active = deviceType === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setDeviceType(label)}
                    className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                      active
                        ? "border-cyan-400 bg-cyan-500/15 text-white ring-1 ring-cyan-400/50"
                        : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        active ? "text-cyan-400" : "text-slate-500"
                      }`}
                    />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Passo 2: Modalidade de Atendimento */}
          <div className="mt-7">
            <label className="block text-sm font-bold text-white">
              2. Como prefere o atendimento?
            </label>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {siteConfig.serviceModes.map((mode, idx) => {
                const active = serviceMode === mode.title;
                const Icon = idx === 0 ? Home : Wrench;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setServiceMode(mode.title)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-cyan-400 bg-cyan-500/15 ring-1 ring-cyan-400/50"
                        : "border-slate-800 bg-slate-900/70 hover:border-slate-700"
                    }`}
                  >
                    <Icon
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        active ? "text-cyan-400" : "text-slate-500"
                      }`}
                    />
                    <div>
                      <span
                        className={`block text-sm font-semibold ${
                          active ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {mode.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        {mode.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Passo 3: Serviços desejados */}
          <div className="mt-7">
            <label className="block text-sm font-bold text-white">
              3. Quais serviços você precisa?{" "}
              <span className="font-normal text-slate-400">
                (pode marcar mais de um)
              </span>
            </label>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {servicesData.map((service) => {
                const checked = selectedServices.includes(service.shortLabel);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.shortLabel)}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                      checked
                        ? "border-emerald-500/60 bg-emerald-500/10 text-white"
                        : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked
                          ? "border-emerald-400 bg-emerald-500 text-slate-950"
                          : "border-slate-600 bg-slate-950"
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>
                    <span className="font-medium">{service.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Passo 4: Observações */}
          <div className="mt-7">
            <label
              htmlFor="quote-notes"
              className="block text-sm font-bold text-white"
            >
              4. Detalhes do equipamento ou problema{" "}
              <span className="font-normal text-slate-400">(opcional)</span>
            </label>
            <textarea
              id="quote-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: Notebook Dell Inspiron travando muito ao ligar, ou bairro em Volta Redonda..."
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {/* Botão de Envio */}
          <div className="mt-7">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Enviar Pré-Orçamento pelo WhatsApp</span>
            </a>
            <p className="mt-2.5 text-center text-xs text-slate-500">
              Sem compromisso • Resposta rápida direto com{" "}
              {siteConfig.ownerName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}