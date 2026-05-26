import { ArrowRight } from "lucide-react";

export default function ElevareMethodSection() {
  const pillars = [
    {
      number: 1,
      title: "Experiência",
      description: "Tudo o que o paciente percebe, sente e vive ao longo da jornada com a clínica",
      items: [
        "Experiência física e sensorial",
        "Experiência emocional",
        "Experiência técnica",
        "Continuidade da jornada",
      ],
      objective: "Criar uma experiência memorável, aumentar satisfação, fortalecer vínculo e estimular retorno e indicação",
      accentColor: "#4a644e",
      bgColor: "bg-[#f0f5f0]",
      borderColor: "border-[#4a644e]",
      textColor: "text-[#4a644e]",
      circleStyle: "bg-[#4a644e]",
    },
    {
      number: 2,
      title: "Estratégia",
      description: "A estrutura que sustenta a excelência e transforma boa experiência em resultado real",
      items: [
        "Processos e padronização",
        "Scripts e comunicação",
        "Conversão",
        "Retenção",
        "Gestão de crise",
        "Dados e métricas",
      ],
      objective: "Tornar a clínica mais organizada, previsível, eficiente e menos dependente de aquisição constante",
      accentColor: "#c86907",
      bgColor: "bg-[#fdf5ec]",
      borderColor: "border-[#c86907]",
      textColor: "text-[#c86907]",
      circleStyle: "bg-[#c86907]",
    },
    {
      number: 3,
      title: "Cultura",
      description: "O que garante consistência na entrega e faz a experiência acontecer de forma contínua",
      items: [
        "Liderança",
        "Experiência do colaborador",
        "Centralidade no paciente",
        "Alinhamento da equipe",
      ],
      objective: "Formar uma equipe comprometida, com senso de pertencimento, autonomia e foco real na experiência do paciente",
      accentColor: "#3a5040",
      bgColor: "bg-[#edf2ee]",
      borderColor: "border-[#3a5040]",
      textColor: "text-[#3a5040]",
      circleStyle: "bg-[#3a5040]",
    },
  ];

  const principles = [
    "Experiência não é detalhe, é diferencial competitivo",
    "Retenção é tão importante quanto aquisição",
    "Percepção de valor influencia conversão",
    "A experiência do paciente começa pela experiência do colaborador",
    "Crescimento sustentável depende de método, não de improviso",
  ];

  return (
    <section id="elevare-method" className="py-24 bg-gradient-to-b from-white via-[#f5f3f0]/30 to-white">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-2 bg-[#c86907]/10 rounded-full">
            <span className="text-[#c86907] font-semibold text-sm uppercase tracking-wide">Framework Exclusivo</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-[#2f2f2f] mb-6">
            O Método Elevare
          </h2>
          <p className="text-xl text-[#6b7c6a] max-w-3xl mx-auto leading-relaxed">
            Um framework de crescimento que une experiência do paciente, estratégia de negócio e cultura organizacional para gerar mais percepção de valor, retenção e crescimento sustentável
          </p>
        </div>

        {/* Os 3 Pilares */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-center text-[#2f2f2f] mb-16">
            Os 3 Pilares Fundamentais
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="flex flex-col h-full">
                {/* Número circular */}
                <div className="flex justify-center mb-6">
                  <div
                    className={`w-20 h-20 rounded-full ${pillar.circleStyle} flex items-center justify-center shadow-lg hover:scale-110 transition-transform`}
                  >
                    <span className="text-white font-bold text-3xl">{pillar.number}</span>
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`${pillar.bgColor} border-2 ${pillar.borderColor} rounded-2xl p-8 flex-1 flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}
                >
                  <h4 className={`text-2xl font-bold ${pillar.textColor} mb-3`}>
                    {pillar.title}
                  </h4>

                  <p className="text-[#4a4a4a] mb-6 text-sm leading-relaxed font-medium">
                    {pillar.description}
                  </p>

                  <div className="space-y-3 mb-6 flex-1">
                    {pillar.items.map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div
                          className={`w-6 h-6 rounded-full ${pillar.circleStyle} flex items-center justify-center flex-shrink-0 mt-0.5`}
                        >
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                        <span className="text-sm text-[#4a4a4a] leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Objetivo */}
                  <div className={`border-l-4 ${pillar.borderColor} bg-white/60 rounded-lg p-4 mt-auto`}>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#888] mb-2">Objetivo</p>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed font-medium">{pillar.objective}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Como os Pilares se Conectam */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-center text-[#2f2f2f] mb-16">
            Como os Pilares se Conectam
          </h3>

          <div className="bg-white rounded-3xl border-2 border-[#e0d9d0] p-10 md:p-12 shadow-lg">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 mb-12">
              {/* Pilar 1 */}
              <div className="flex flex-col items-center flex-1">
                <div className="w-24 h-24 rounded-full bg-[#4a644e] flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white font-bold text-2xl">1</span>
                </div>
                <p className="text-[#2f2f2f] font-bold text-center">Experiência</p>
                <p className="text-xs text-[#6b7c6a] text-center mt-2">Define o que o paciente vive</p>
              </div>

              <div className="hidden md:block text-[#c86907]">
                <ArrowRight className="w-8 h-8" />
              </div>
              <div className="md:hidden w-1 h-8 bg-[#c86907] rounded-full mx-auto"></div>

              {/* Pilar 2 */}
              <div className="flex flex-col items-center flex-1">
                <div className="w-24 h-24 rounded-full bg-[#c86907] flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white font-bold text-2xl">2</span>
                </div>
                <p className="text-[#2f2f2f] font-bold text-center">Estratégia</p>
                <p className="text-xs text-[#6b7c6a] text-center mt-2">Estrutura como isso será sustentado</p>
              </div>

              <div className="hidden md:block text-[#3a5040]">
                <ArrowRight className="w-8 h-8" />
              </div>
              <div className="md:hidden w-1 h-8 bg-[#3a5040] rounded-full mx-auto"></div>

              {/* Pilar 3 */}
              <div className="flex flex-col items-center flex-1">
                <div className="w-24 h-24 rounded-full bg-[#3a5040] flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-white font-bold text-2xl">3</span>
                </div>
                <p className="text-[#2f2f2f] font-bold text-center">Cultura</p>
                <p className="text-xs text-[#6b7c6a] text-center mt-2">Garante quem entrega com consistência</p>
              </div>
            </div>

            {/* Resultado Final */}
            <div className="bg-gradient-to-r from-[#3a5040] via-[#4a644e] to-[#6b7c6a] rounded-2xl p-8 text-center">
              <p className="text-white text-sm font-bold uppercase tracking-widest mb-3">Resultado Final</p>
              <p className="text-white text-2xl font-bold leading-relaxed">
                Uma clínica mais forte, mais desejada, mais rentável e menos vulnerável à guerra de preços
              </p>
            </div>
          </div>
        </div>

        {/* Essência do Método */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-center text-[#2f2f2f] mb-16">
            Essência do Método Elevare
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => {
              const colors = [
                { bg: "bg-[#f0f5f0]", border: "border-[#4a644e]", icon: "bg-[#4a644e]" },
                { bg: "bg-[#fdf5ec]", border: "border-[#c86907]", icon: "bg-[#c86907]" },
                { bg: "bg-[#edf2ee]", border: "border-[#3a5040]", icon: "bg-[#3a5040]" },
                { bg: "bg-[#f5f3f0]", border: "border-[#4a644e]", icon: "bg-[#4a644e]" },
                { bg: "bg-[#fdf5ec]", border: "border-[#c86907]", icon: "bg-[#c86907]" },
              ];
              const color = colors[index % colors.length];

              return (
                <div
                  key={index}
                  className={`${color.bg} border-2 ${color.border} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full ${color.icon} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <p className="text-[#2f2f2f] font-medium leading-relaxed">{principle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Frase Final */}
        <div className="bg-gradient-to-r from-[#3a5040] via-[#4a644e] to-[#6b7c6a] rounded-3xl p-12 md:p-16 text-center shadow-2xl">
          <p className="text-white text-2xl md:text-3xl font-bold leading-relaxed">
            O Método Elevare transforma clínicas em negócios mais memoráveis, organizados e sustentáveis por meio da integração entre experiência, estratégia e cultura.
          </p>
        </div>
      </div>
    </section>
  );
}
