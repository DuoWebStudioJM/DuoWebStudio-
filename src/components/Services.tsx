import { useState } from "react";
import {
  Code2,
  LayoutTemplate,
  Megaphone,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

type Filter = "todos" | "vk" | "jm";

const services = [
  {
    num: "01",
    owner: "jm" as const,
    ownerLabel: "João Martins",
    icon: Code2,
    title: "Sites & Portfólios",
    desc: "Desenvolvimento rápido, responsivo e sob medida para destacar a sua marca com identidade própria.",
    tags: ["React", "TypeScript", "Responsivo"],
    accent: "text-[#8338EC]",
    borderHover: "hover:border-[#8338EC]",
    badge: "bg-[#8338EC]/15 text-[#b583ff]",
  },
  {
    num: "02",
    owner: "jm" as const,
    ownerLabel: "João Martins",
    icon: LayoutTemplate,
    title: "Landing Pages",
    desc: "Páginas pensadas para conversão, carregamento veloz e chamada para ação clara para gerar clientes.",
    tags: ["Alta conversão", "SEO", "Performance"],
    accent: "text-[#8338EC]",
    borderHover: "hover:border-[#8338EC]",
    badge: "bg-[#8338EC]/15 text-[#b583ff]",
  },
  {
    num: "03",
    owner: "vk" as const,
    ownerLabel: "Vinicios Amorim",
    icon: Megaphone,
    title: "Tráfego & Estratégia",
    desc: "Planejamento de campanhas e posicionamento digital para atrair o público certo e escalar vendas.",
    tags: ["Meta Ads", "Posicionamento", "Funil"],
    accent: "text-[#FB5607]",
    borderHover: "hover:border-[#FB5607]",
    badge: "bg-[#FB5607]/15 text-[#ff8752]",
  },
  {
    num: "04",
    owner: "vk" as const,
    ownerLabel: "Vinicios Amorim",
    icon: Sparkles,
    title: "Identidade & Conteúdo",
    desc: "Visual coeso, design, gestão de redes sociais e edição de vídeo e imagem para passar autoridade.",
    tags: ["Design", "Audiovisual", "Social Media"],
    accent: "text-[#FB5607]",
    borderHover: "hover:border-[#FB5607]",
    badge: "bg-[#FB5607]/15 text-[#ff8752]",
  },
];

const filters: { id: Filter; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "vk", label: "Vinicios Amorin" },
  { id: "jm", label: "João Martins" },
];

export function Services() {
  const [active, setActive] = useState<Filter>("todos");

  const visibleServices =
    active === "todos"
      ? services
      : services.filter((s) => s.owner === active);

  return (
    <section id="servicos" className="bg-[#212529] text-[#E9ECEF] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* Cabeçalho + Filtros */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FB5607]">
              Serviços
            </span>
            <h2 className="font-serif-accent text-3xl md:text-5xl mt-3 leading-tight">
              O que fazemos por você
            </h2>
            <div className="w-16 h-1 bg-[#8338EC] mt-4" />
          </div>

          {/* Botões de filtro */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const isSelected = active === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActive(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    isSelected
                      ? f.id === "vk"
                        ? "bg-[#FB5607] border-[#FB5607] text-[#E9ECEF]"
                        : f.id === "jm"
                          ? "bg-[#8338EC] border-[#8338EC] text-[#E9ECEF]"
                          : "bg-[#E9ECEF] border-[#E9ECEF] text-[#212529]"
                      : "bg-transparent border-white/15 text-[#E9ECEF]/70 hover:border-white/40 hover:text-[#E9ECEF]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade de 4 cards dinâmicos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleServices.map(
            ({ num, ownerLabel, icon: Icon, title, desc, tags, accent, borderHover, badge }) => (
              <a
                key={num}
                href="#contato"
                className={`group flex flex-col justify-between gap-6 bg-white/[0.03] border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06] ${borderHover}`}
              >
                <div className="space-y-4">
                  {/* Topo: ícone + número */}
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className={`w-5 h-5 ${accent}`} />
                    </div>
                    <span className="font-display text-2xl text-white/15 group-hover:text-white/40 transition-colors">
                      {num}
                    </span>
                  </div>

                  {/* Título e descrição */}
                  <div className="space-y-2">
                    <h3 className="font-serif-accent text-xl text-[#E9ECEF]">
                      {title}
                    </h3>
                    <p className="text-sm text-[#E9ECEF]/70 leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] text-[#E9ECEF]/75 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Rodapé do card */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${badge}`}>
                    {ownerLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#E9ECEF]/60 group-hover:text-[#E9ECEF] transition-colors">
                    Orçar
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
