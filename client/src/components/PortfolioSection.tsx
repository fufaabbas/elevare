/**
 * Portfolio Section Component - Converted to Impact Stats
 * Design: Elevação Moderna Orgânica
 * - Display key statistics and impact metrics
 * - Professional presentation
 */

export default function PortfolioSection() {
  const stats = [
    {
      number: '18+',
      label: 'Anos na Área da Saúde',
      description: 'Experiência consolidada em clínicas de saúde e estética',
      color: 'from-[#c86907] to-[#e8a76f]',
    },
    {
      number: '50+',
      label: 'Clínicas Impactadas',
      description: 'Transformações de experiência do paciente em todo o Brasil',
      color: 'from-[#4a644e] to-[#6b7c6a]',
    },
    {
      number: '∞',
      label: 'Potencial de Crescimento',
      description: 'Cada clínica tem oportunidades ilimitadas de melhoria',
      color: 'from-[#8fbc8f] to-[#a8d4a8]',
    },
  ];

  return (
    <section id="impacto" className="relative py-20 md:py-32 bg-[#f5f3f0] overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Impacto</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] mt-4 mb-6 leading-tight">
            Meu Impacto no Setor
          </h2>
          <p className="text-lg text-[#6b7c6a] max-w-2xl mx-auto leading-relaxed">
            Números que refletem a transformação de clínicas através do Método Elevare
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative overflow-hidden bg-gradient-to-br ${stat.color} rounded-2xl p-8 md:p-12 text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20"></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <p className="text-6xl md:text-7xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </p>
                <h3 className="text-xl md:text-2xl font-bold mb-3">
                  {stat.label}
                </h3>
                <p className="text-white/90 leading-relaxed">
                  {stat.description}
                </p>
              </div>

              {/* Decorative accent */}
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -mb-16 -ml-16 group-hover:scale-150 transition-transform duration-300"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative SVG wave */}
      <svg
        className="absolute bottom-0 left-0 w-full h-auto"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ transform: 'translateY(1px)' }}
      >
        <path
          d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z"
          fill="white"
          opacity="0.5"
        ></path>
      </svg>
    </section>
  );
}
