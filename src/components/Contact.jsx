import { MapPin, Clock3, Phone, Instagram } from "lucide-react";

const contacts = [
  {
    name: "Fernando",
    phoneLabel: "(18) 98108-5491",
    phoneLink: "https://wa.me/5518981085491",
  },
  {
    name: "Daniel",
    phoneLabel: "(18) 99760-0660",
    phoneLink: "https://wa.me/5518997600660",
  },
];

export default function Contact() {
  return (
    <section id="contato" className="bg-[#0b1220] pb-24 text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[30px] border border-white/10 bg-black/40 p-8 shadow-sm backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
              Contato
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
              Fale direto com um dos responsáveis.
            </h2>

            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
              Atendimento rápido via WhatsApp para tirar dúvidas, consultar
              disponibilidade e negociar condições.
            </p>

            <div className="mt-8 space-y-6 text-white/80">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Localização</p>
                  <p className="mt-1 text-white/70">
                    Rua Tupinambás, 1130 - Bairro Morumbi - Araçatuba - SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Horário</p>
                  <p className="mt-1 text-white/70">
                    Segunda das 8:30h às 18h e sábado das 8:30h às 12h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300">
                  <Phone size={20} />
                </div>

                <div className="w-full">
                  <p className="font-semibold text-white">WhatsApp</p>

                  <div className="mt-3 space-y-3">
                    {contacts.map((contact) => (
                      <a
                        key={contact.name}
                        href={contact.phoneLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white/75 transition hover:border-amber-500/30 hover:bg-white/[0.05] hover:text-white"
                      >
                        <span className="font-medium">{contact.name}</span>
                        <span>{contact.phoneLabel}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-300">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Instagram</p>
                  <a
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-white/70 transition hover:text-amber-300"
                  >
                    @autoveiculos.ata
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-black/40 shadow-sm backdrop-blur-md">
            <iframe
              src="https://www.google.com/maps?q=Rua+Tupinambás,+1130,+Araçatuba,+SP&output=embed"
              className="h-[320px] w-full border-0"
              loading="lazy"
            ></iframe>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1220]/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
