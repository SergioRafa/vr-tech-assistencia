import { processData } from "../data/processData";

export default function Process() {
  return (
    <section id="processo" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-cyan-400 uppercase">
            Transparência Total
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Como funciona o atendimento
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Você acompanha cada etapa do serviço com clareza técnica, sem
            linguagem complicada ou custos ocultos.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processData.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 font-mono text-sm font-bold text-cyan-400 ring-1 ring-cyan-500/30">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}