export function Footer() {
  return (
    <footer className="bg-[#212529] text-[#E9ECEF] py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Marca */}
        <div className="lg:col-span-5 space-y-4">
          <a
            href="#inicio"
            className="inline-flex flex-col leading-none shrink-0"
          >
            <span className="inline-flex items-center gap-2 font-display text-3xl text-[#E9ECEF]">
              <span>DUO.WEB</span>
              <span className="text-[#FB5607] text-4xl leading-none">*</span>
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[#E9ECEF]/60 -mt-1">
              studio
            </span>
          </a>
          <p className="text-sm text-[#E9ECEF]/65 max-w-sm leading-relaxed">
            Unindo marketing, comunicação, design e desenvolvimento Full Stack
            para transformar ideias em resultados concretos.
          </p>
        </div>

        {/* Navegação */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#FB5607]">
            Navegação
          </h4>
          <ul className="space-y-2 text-sm text-[#E9ECEF]/75">
            <li>
              <a href="#inicio" className="hover:text-[#E9ECEF] transition-colors">
                Início
              </a>
            </li>
            <li>
              <a href="#sobre" className="hover:text-[#E9ECEF] transition-colors">
                Sobre
              </a>
            </li>
            <li>
              <a href="#servicos" className="hover:text-[#E9ECEF] transition-colors">
                Serviços
              </a>
            </li>
            <li>
              <a href="#projetos" className="hover:text-[#E9ECEF] transition-colors">
                Projetos
              </a>
            </li>
          </ul>
        </div>
        {/* Serviços */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#8338EC]">
            Frentes
          </h4>
          <ul className="space-y-2 text-sm text-[#E9ECEF]/75">
            <li>Sites &amp; Portfólios</li>
            <li>Landing Pages</li>
            <li>Tráfego &amp; Estratégia</li>
            <li>Identidade &amp; Conteúdo</li>
          </ul>
        </div>
        {/* Contato */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#FB5607]">
            Contato
          </h4>
          <ul className="space-y-2 text-sm text-[#E9ECEF]/75">
            <li>
              <a
                href="https://wa.me/message/RM24BAUNG6PDA1"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FB5607] transition-colors"
              >
                WhatsApp
              </a>
            </li>
            <li>contato@duoweb.com.br</li>
            <li>Recife, PE • Brasil</li>
            <li>Atendimento remoto</li>
          </ul>
        </div>
      </div>

      {/* Linha final */}
      <div className="max-w-7xl mx-auto px-5 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#E9ECEF]/50">
        <p>© {new Date().getFullYear()} DUO.WEB studio. Todos os direitos reservados.</p>
        <p>Vinicios Amorin &amp; João Martins</p>
      </div>
    </footer>
  );
}