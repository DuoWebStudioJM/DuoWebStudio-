import { ArrowUpRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/message/RM24BAUNG6PDA1";

export function TestimonialsCTA() {
  return (
    <section
      id="contato"
      className="bg-[#8338EC] px-6 sm:px-10 py-16 md:py-24 flex items-center justify-center"
    >
      <div className="max-w-3xl w-full mx-auto">
        <div className="bg-[#212529] text-[#E9ECEF] border-2 border-[#212529] rounded-3xl p-8 sm:p-12 md:p-14 shadow-[10px_10px_0px_rgba(33,37,41,0.35)] text-center flex flex-col items-center space-y-6">
          <span className="inline-flex items-center gap-2 bg-[#8338EC]/20 text-[#c9a3ff] border border-[#8338EC]/40 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#FB5607] animate-pulse" />
            Vamos trabalhar juntos
          </span>

          <h2 className="font-serif-accent text-4xl sm:text-5xl md:text-6xl leading-[1.08]">
            Tem um projeto{" "}
            <span className="italic text-[#FB5607]">em mente?</span>
          </h2>

          <p className="text-sm sm:text-base text-[#E9ECEF]/75 leading-relaxed max-w-xl">
            Conta pra gente o que você quer construir ou destravar no seu
            negócio. A gente monta a estrutura digital completa com você.
          </p>

          {/* Aviso de orçamento sob medida */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl px-5 py-3 max-w-lg">
            <p className="text-xs sm:text-sm text-[#E9ECEF]/80 leading-relaxed">
              <strong className="text-[#FB5607]">Valores sob medida:</strong>{" "}
              não trabalhamos com tabela fixa. Cada projeto tem um escopo
              diferente e o orçamento é fechado de acordo com a sua necessidade.
            </p>
          </div>

          <div className="pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#FB5607] text-[#E9ECEF] px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#E9ECEF] hover:text-[#212529] transition-colors"
            >
              Iniciar um projeto <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}