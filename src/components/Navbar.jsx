import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/autoveiculos.png";

export default function Navbar({ openModal, setOpenModal }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1220]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="group flex items-center text-white transition-opacity hover:opacity-95"
          >
            <img
              src={logo}
              alt="Auto Veículos"
              className="h-18 w-auto object-contain drop-shadow-[0_0_12px_rgba(251,191,36,0.12)] transition-transform duration-200 group-hover:scale-[1.02] sm:h-18"
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#inicio" className="transition hover:text-white">
              Início
            </a>
            <a href="#veiculos" className="transition hover:text-white">
              Veículos
            </a>
            <a href="#contato" className="transition hover:text-white">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpenModal(true)}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full border border-amber-500/30 bg-gradient-to-b from-[#0b1220] to-[#070c18] px-5 py-3 text-[13px] font-medium tracking-wide text-white shadow-[0_2px_0_0_rgba(251,191,36,0.15)] transition-all duration-200 hover:scale-[1.02] hover:border-amber-400/50 hover:shadow-[0_3px_10px_rgba(251,191,36,0.15)] active:translate-y-[2px]"
            >
              <MessageCircle size={16} />
              Falar no WhatsApp
            </button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all duration-150 hover:border-amber-400/40 hover:bg-[#0f172a] active:scale-[0.96] md:hidden"
              aria-label="Abrir menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-[#0b1220]/95 px-4 py-5 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-2 text-sm text-white/85">
              <a
                href="#inicio"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 transition hover:bg-white/[0.04] hover:text-white"
              >
                Início
              </a>

              <a
                href="#veiculos"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 transition hover:bg-white/[0.04] hover:text-white"
              >
                Veículos
              </a>

              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 transition hover:bg-white/[0.04] hover:text-white"
              >
                Contato
              </a>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setOpenModal(true);
                }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-amber-500/30 bg-gradient-to-b from-[#0b1220] to-[#070c18] px-5 py-3 text-[13px] font-medium tracking-wide text-white shadow-[0_2px_0_0_rgba(251,191,36,0.15)] transition-all duration-200 hover:border-amber-400/50"
              >
                <MessageCircle size={16} />
                Falar no WhatsApp
              </button>
            </nav>
          </div>
        )}
      </header>

      {openModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0b1220] p-6 text-white shadow-xl">
            <p className="text-lg font-semibold">Falar com qual vendedor?</p>

            <div className="mt-5 space-y-3">
              <a
                href="https://wa.me/5518981085491?text=Olá! Quero informações sobre os veículos."
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-amber-500/40 hover:bg-white/[0.05]"
              >
                Fernando
              </a>

              <a
                href="https://wa.me/5518997600660?text=Olá! Quero informações sobre os veículos."
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-amber-500/40 hover:bg-white/[0.05]"
              >
                Daniel
              </a>
            </div>

            <button
              type="button"
              onClick={() => setOpenModal(false)}
              className="mt-5 w-full text-sm text-white/50 transition hover:text-white"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}