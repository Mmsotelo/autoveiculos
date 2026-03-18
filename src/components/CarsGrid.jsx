import { motion } from "framer-motion";
import {
  Calendar,
  Gauge,
  MessageCircle,
  Settings2,
  Instagram,
} from "lucide-react";
import { cars } from "../data/cars";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const owners = {
  daniel: {
    phone: "5518997600660",
  },
  fernando: {
    phone: "5518981085491",
  },
};

export default function CarsGrid() {
  return (
    <section id="veiculos" className="bg-[#0b1220] py-20 text-white md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Veículos em destaque
          </div>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            Confira nosso estoque atualizado e encontre o carro ideal para você.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
            Esses são alguns dos veículos disponíveis no momento. Entre em contato para mais informações, fotos e condições especiais. Estamos prontos para ajudar você a encontrar o carro dos seus sonhos.  
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {cars.map((car, index) => {
            const ownerPhone = owners[car.owner]?.phone ?? "5511999999999";

            return (
              <motion.article
                key={car.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.04 }}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-black/40 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30 hover:bg-black/50 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="min-h-[56px] text-xl font-semibold text-white">
                    {car.name}
                  </h3>

                  <p className="mt-3 text-2xl font-bold text-amber-300">
                    {car.price}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-white/75">
                    <div className="flex items-center gap-3">
                      <Calendar size={16} className="text-amber-300" />
                      <span>{car.year}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Settings2 size={16} className="text-amber-300" />
                      <span>{car.transmission}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <Gauge size={16} className="text-amber-300" />
                      <span>{car.mileage}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <a
                      href={`https://wa.me/${ownerPhone}?text=${encodeURIComponent(
                        `Olá! Tenho interesse no ${car.name}.`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-500/30 bg-gradient-to-b from-[#0b1220] to-[#070c18] px-5 py-3 text-[13px] font-medium tracking-wide text-white shadow-[0_2px_0_0_rgba(251,191,36,0.15)] transition-all duration-200 hover:scale-[1.02] hover:border-amber-400/50 hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)] active:translate-y-[2px]"
                    >
                      <MessageCircle size={16} />
                      Tenho interesse
                    </a>

                    {car.instagram && (
                      <a
                        href={car.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium tracking-wide text-white/70 transition-all duration-150 hover:border-white/30 hover:bg-white/5 hover:text-white"
                      >
                        <Instagram size={14} />
                        Ver mais fotos
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
