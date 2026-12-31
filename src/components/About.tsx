function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function About() {
  return (
    <section id="sobre" className="max-w-7xl mx-auto px-5 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Texto principal */}
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8338EC]">
            Sobre nós • DUO.web
          </span>

          <h2 className="font-serif-accent text-3xl md:text-5xl leading-tight text-[#212529]">
            Sua marca precisa aparecer bem.
            <br />
            <span className="italic text-[#FB5607]">
              E funcionar melhor ainda.
            </span>
          </h2>

          <p className="text-base text-[#212529]/85 leading-relaxed">
            A <strong>DUO.web</strong> junta duas pontas que raramente andam
            bem juntas no mercado: quem faz sua marca chamar atenção e quem faz
            a tecnologia rodar por trás.
          </p>

          <p className="text-base text-[#212529]/80 leading-relaxed">
            A gente não entrega "só um site" nem "só um post". Entendemos o
            gargalo do seu negócio e montamos a estrutura digital completa para
            você vender mais e operar melhor.
          </p>

          <p className="text-sm font-medium text-[#212529] border-l-4 border-[#FB5607] pl-4 py-1">
            Do planejamento à execução. Da ideia ao resultado.
          </p>
        </div>

        {/* As duas frentes da DUO.web */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Frente Vinicios Amorin */}
          <div className="bg-[#E9ECEF] border-2 border-[#212529] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <span className="inline-block bg-[#FB5607] text-[#E9ECEF] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Imagem &amp; Crescimento
              </span>

              <div>
                <h3 className="font-display text-2xl uppercase text-[#212529] leading-tight whitespace-nowrap">
                  Vinicios Amorim
                </h3>

                <p className="text-xs font-semibold text-[#8338EC] uppercase tracking-wider mt-2">
                  Marketing, Design &amp; Tráfego
                </p>
              </div>

              <p className="text-sm text-[#212529]/80 leading-relaxed">
                Cuida de todo o posicionamento visual e comercial: design,
                conteúdo, redes sociais, edição de vídeo e imagem e tráfego pago
                para atrair o público certo.
              </p>
            </div>

            <a
              href="https://instagram.com/SEU_INSTA_DO_VK"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#212529]/20 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#212529] hover:border-[#FB5607] hover:text-[#FB5607] transition-colors w-fit"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram
            </a>
          </div>

          {/* Frente João Martins */}
          <div className="bg-[#212529] text-[#E9ECEF] border-2 border-[#212529] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <span className="inline-block bg-[#8338EC] text-[#E9ECEF] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Código &amp; Estrutura
              </span>

              <div>
                <h3 className="font-display text-2xl uppercase leading-tight whitespace-nowrap">
                  João Martins
                </h3>
                <p className="text-xs font-semibold text-[#FB5607] uppercase tracking-wider mt-2">
                  Full Stack &amp; Dados
                </p>
              </div>

              <p className="text-sm text-[#E9ECEF]/80 leading-relaxed">
                Coloca a mão na massa no Full Stack, dados e automações: sites
                rápidos, landing pages que convertem, sistemas sob medida e
                integrações para eliminar processo manual.
              </p>
            </div>

            <a
              href="https://www.instagram.com/joao_martiins4?evlk=aHYxOGs2MzY0NHIx"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/20 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E9ECEF] hover:border-[#8338EC] hover:text-[#8338EC] transition-colors w-fit"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
