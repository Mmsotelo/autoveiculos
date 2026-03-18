import { motion } from "framer-motion";
import { BadgeDollarSign, CarFront, ShieldCheck } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Hero({ setOpenModal }) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0b1220] bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.14),_transparent_35%),linear-gradient(180deg,rgba(11,18,32,1)_0%,rgba(15,23,42,1)_100%)]"
    >
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/5 px-4 py-2 text-sm font-medium text-amber-300 backdrop-blur">
              <ShieldCheck size={16} />
              Veículos selecionados e atendimento direto
            </div>

            <h1 className="mt-8 text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl md:leading-[1.02]">
              Seu carro novo pode estar aqui.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.6] text-white/65">
              Veja os veículos disponíveis e fale direto no WhatsApp para agendar uma visita, ver fotos e ter acesso a condições especiais. Estamos prontos para ajudar você a encontrar o carro dos seus sonhos.  
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setOpenModal(true)}
                className="inline-flex items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-b from-[#0b1220] to-[#070c18] px-5 py-3 text-[13px] font-medium tracking-wide text-white shadow-[0_2px_0_0_rgba(251,191,36,0.15)] transition-all duration-200 hover:scale-[1.02] hover:border-amber-400/50 hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)] active:translate-y-[2px]"
              >
                Ver veículos disponíveis
              </button>

              <a
                href="#veiculos"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white/80 transition-all duration-150 hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                Ir para catálogo
              </a>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-black/40 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/20 hover:bg-black/50">
                <CarFront className="mx-auto text-amber-300" size={22} />
                <div className="mt-3 text-lg font-bold text-white">
                  Veículos revisados
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Estoque selecionado com foco em qualidade
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/40 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/20 hover:bg-black/50">
                <BadgeDollarSign className="mx-auto text-amber-300" size={22} />
                <div className="mt-3 text-lg font-bold text-white">
                  Condições facilitadas
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Atendimento rápido para negociação
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/40 p-5 text-center shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/20 hover:bg-black/50">
                <ShieldCheck className="mx-auto text-amber-300" size={22} />
                <div className="mt-3 text-lg font-bold text-white">
                  Atendimento direto
                </div>
                <div className="mt-1 text-sm text-white/60">
                  Fale sem intermediários pelo WhatsApp
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
