import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="max-w-7xl mx-auto px-5 pt-10 pb-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Texto */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#D94E2A]">
            Portfólios Web &amp; Marketing Digital
          </span>

          <h1
            className="font-display uppercase leading-[0.82] text-[#161616]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.2rem)" }}
          >
            Sites que
            <br />
            <span className="relative inline-block">
              convertem
              <span className="hidden sm:block h-2 w-full bg-[#F4C542] -mt-2" />
            </span>
          </h1>

          <p className="text-base md:text-lg text-[#161616]/80 max-w-md leading-relaxed">
            Criamos portfólios sob medida e estratégias de marketing digital para
            tirar sua marca do anonimato e gerar clientes reais.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 bg-[#F4C542] text-[#161616] px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-[#161616] hover:text-[#FAF6EE] transition-colors"
            >
              Ver projetos <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center border border-[#161616]/25 px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider hover:border-[#161616] transition-colors"
            >
              Nossos serviços
            </a>
          </div>
        </div>

        {/* Visual / Espaço para a foto da dupla */}
        <div className="lg:col-span-6 relative">
          {/* Bloco amarelo decorativo (só em telas maiores) */}
          <div className="hidden sm:block absolute -top-4 -right-4 w-full h-full bg-[#F4C542] rounded-2xl -z-10" />

          <div className="aspect-[4/3] sm:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#161616] border border-black/10 flex items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}dupla-hero.webp`}
              alt="Vinicios Amorin e João Martins - DUO.web"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Selo simples */}
          <div className="hidden sm:flex absolute -bottom-5 -left-5 w-24 h-24 rounded-full bg-[#D94E2A] text-[#FAF6EE] items-center justify-center text-center text-[10px] font-bold uppercase tracking-wider p-2 shadow-lg rotate-[-8deg] z-10">
            Web + MKT Digital
          </div>
        </div>
      </div>
    </section>
  );
}
