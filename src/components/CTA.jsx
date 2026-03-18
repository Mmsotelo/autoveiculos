import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function CTA({ setOpenModal }) {
  return (
    <section className="bg-[#0b1220] py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,rgba(15,23,42,1)_0%,rgba(10,16,30,1)_100%)] px-8 py-10 text-white shadow-xl shadow-black/20 md:px-12 md:py-14"
        >
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute left-0 bottom-0 h-40 w-40 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            {" "}
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300/90">
              Atendimento direto
            </p>
            <h2 className="mt-4 mx-auto max-w-4xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              {" "}
              Não encontrou o que procurava? Fale direto no WhatsApp e veja outras opções disponíveis.
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {" "}
              Tire dúvidas, consulte condições e receba atendimento rápido sobre
              os veículos disponíveis.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              {" "}
              <button
                type="button"
                onClick={() => setOpenModal(true)}
                className="inline-flex items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-b from-[#0b1220] to-[#070c18] px-5 py-3 text-[13px] font-medium tracking-wide text-white shadow-[0_2px_0_0_rgba(251,191,36,0.15)] transition-all duration-200 hover:scale-[1.02] hover:border-amber-400/50 hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)] active:translate-y-[2px]"
              >
                Falar no WhatsApp <ChevronRight size={16} className="ml-1" />
              </button>
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white/80 transition-all duration-150 hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                Ver contato
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
