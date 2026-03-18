export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1220] py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 text-sm text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© 2026 Auto Veículos. Todos os direitos reservados.</p>

        <div className="flex items-center gap-5">
          <a href="#inicio" className="transition hover:text-white">
            Início
          </a>
          <a href="#veiculos" className="transition hover:text-white">
            Veículos
          </a>
          <a href="#contato" className="transition hover:text-white">
            Contato
          </a>
        </div>
      </div>
    </footer>
  );
}