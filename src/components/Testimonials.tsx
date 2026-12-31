const testimonials = [
  {
    quote:
      "A DUO.web entregou muito mais que um site bonito. Alinharam a comunicação visual com uma página rápida que começou a gerar contatos logo na primeira semana.",
    author: "Cliente de Exemplo",
    role: "Empreendedor Digital",
  },
  {
    quote:
      "O diferencial é resolver marketing e tecnologia no mesmo lugar. Não precisei ficar traduzindo o que o designer queria para o programador.",
    author: "Parceiro Comercial",
    role: "Gestor de Marca",
  },
  {
    quote:
      "Atendimento direto, prazo cumprido e visão de resultado. Nosso posicionamento digital mudou completamente depois do projeto.",
    author: "Projeto Esportivo",
    role: "Atleta & Patrocínios",
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="bg-[#FB5607] text-[#E9ECEF] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Título da seção */}
          <div className="lg:col-span-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#212529]">
              Depoimentos
            </span>
            <h2 className="font-serif-accent text-3xl md:text-4xl mt-3 leading-tight text-[#E9ECEF]">
              O que dizem sobre nós
            </h2>
            <div className="w-16 h-1 bg-[#212529] mt-4" />
          </div>

          {/* Carrossel no mobile | 3 colunas no desktop */}
          <div className="lg:col-span-9 flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-8 scrollbar-hide">
            {testimonials.map((item) => (
              <div
                key={item.author}
                className="min-w-[85%] sm:min-w-[60%] md:min-w-0 snap-center flex flex-col justify-between gap-6 border-t border-[#E9ECEF]/30 pt-5 md:border-t-0 md:pt-0"
              >
                <p className="text-sm md:text-base leading-relaxed text-[#E9ECEF]/95">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div>
                  <p className="font-bold text-xs uppercase tracking-wider text-[#212529]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#E9ECEF]/80 mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-[#E9ECEF]/75 mt-4 md:hidden">
          Deslize para o lado para ver mais →
        </p>
      </div>
    </section>
  );
}
