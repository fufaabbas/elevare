import { CheckCircle2 } from 'lucide-react';

/**
 * About Section Component
 * Design: Elevação Moderna Orgânica
 * - Professional about section with image and text
 * - Asymmetric layout (image left, text right)
 * - Highlight key achievements
 */

interface AboutSectionProps {
  aboutImageUrl: string;
}

export default function AboutSection({ aboutImageUrl }: AboutSectionProps) {
  const highlights = [
    'Cirurgiã-Dentista com formação clínica sólida',
    'Criadora do Método Elevare™ - framework proprietário de CX',
    'Especialista em diagnóstico da experiência de clínicas',
    'Consultora em estratégia de retenção de pacientes',
    'Autora de ebooks sobre experiência do paciente',
    'Trabalha com clínicas de saúde, estética e outros segmentos',
  ];

  return (
    <section id="sobre" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Image */}
          <div className="relative order-2 md:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src={aboutImageUrl}
                alt="Fufa Abbas"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border-4 border-[#c86907] rounded-2xl opacity-20"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#8fbc8f] rounded-full opacity-10"></div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center space-y-8 order-1 md:order-2">
            <div className="space-y-4">
              <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">
                Sobre Mim
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] leading-tight">
                Especialista em Experiência do Paciente
              </h2>
            </div>

            <p className="text-lg text-[#6b7c6a] leading-relaxed">
              Sou cirurgiã-dentista com uma visão que vai muito além do consultório. Ao longo da minha trajetória, identifiquei um padrão que se repete em clínicas de todo o Brasil: profissionais tecnicamente brilhantes perdendo pacientes não por falta de competência clínica, mas por falta de estratégia em experiência do cliente.
            </p>

            <p className="text-lg text-[#6b7c6a] leading-relaxed">
              Dessa observação nasceu o Método Elevare, um framework completo que une psicologia do consumidor, design de experiência e comunicação premium para transformar o momento do atendimento em uma experiência memorável para o paciente e no ponto mais estratégico de crescimento da clínica.
            </p>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c86907] flex-shrink-0 mt-0.5" />
                  <span className="text-[#2f2f2f] font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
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
          fill="#f5f3f0"
          opacity="0.3"
        ></path>
      </svg>
    </section>
  );
}
