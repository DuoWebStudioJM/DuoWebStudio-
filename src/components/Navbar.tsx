import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/message/RM24BAUNG6PDA1";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#E9ECEF]/90 backdrop-blur-md border-b border-[#212529]/10">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-4">
        {/* Logo DUO.WEB studio */}
        <a
          href="#inicio"
          className="inline-flex flex-col leading-none shrink-0 group"
        >
          <span className="inline-flex items-center gap-1.5 font-display text-2xl text-[#212529] tracking-tight">
            <span>DUO.WEB</span>
            <span className="text-[#FB5607] text-3xl leading-none">*</span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#212529]/70 -mt-1">
            studio
          </span>
        </a>

        {/* Links Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wider text-[#212529]/80 hover:text-[#8338EC] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botão Desktop */}
        <div className="hidden md:block shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FB5607] text-[#E9ECEF] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#8338EC] transition-colors"
          >
            Vamos Conversar <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Botão Menu Mobile */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
          className="md:hidden p-2 rounded-lg text-[#212529] hover:bg-[#212529]/10 transition-colors cursor-pointer"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="md:hidden border-t border-[#212529]/10 bg-[#E9ECEF] px-5 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-bold uppercase tracking-wider text-[#212529]/80 hover:text-[#8338EC] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#FB5607] text-[#E9ECEF] px-5 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#8338EC] transition-colors"
          >
            Vamos Conversar <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}