import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

/**
 * Methodology Section Component
 * Design: Elevação Moderna Orgânica
 * - Showcase the Elevare methodology
 * - Step-by-step process visualization
 * - Organic flowing design
 */

interface MethodologyStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export default function MethodologySection({ methodologyImageUrl }: { methodologyImageUrl: string }) {
  const steps: MethodologyStep[] = [
    {
      number: '01',
      title: 'Diagnóstico',
      description: 'Auditoria completa da jornada do paciente, identificando pontos de dor e oportunidades de melhoria.',
      icon: '🔍',
    },
    {
      number: '02',
      title: 'Estratégia',
      description: 'Plano personalizado para aumentar satisfação, retenção e indicações de pacientes.',
      icon: '📋',
    },
    {
      number: '03',
      title: 'Design de Jornada',
      description: 'Redesenho dos touchpoints (agendamento, atendimento, pós-atendimento) para excelência.',
      icon: '✨',
    },
    {
      number: '04',
      title: 'Implementação',
      description: 'Execução com treinamento de equipes e suporte completo para garantir adesão.',
      icon: '🚀',
    },
    {
      number: '05',
      title: 'Medição',
      description: 'Acompanhamento de NPS, satisfação, retenção e outros KPIs relevantes para sua clínica.',
      icon: '📊',
    },
    {
      number: '06',
      title: 'Otimização',
      description: 'Ajustes contínuos baseados em dados para manter sua clínica na vanguarda do setor.',
      icon: '🎯',
    },
  ];

  return (
    <section id="metodologia" className="relative py-20 md:py-32 bg-white overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Metodologia</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] mt-4 mb-6 leading-tight">
            O Método Elevare para Clínicas
          </h2>
          <p className="text-lg text-[#6b7c6a] max-w-2xl mx-auto leading-relaxed">
            Um processo comprovado que transforma a experiência do paciente em crescimento sustentável
          </p>
        </div>

        {/* Methodology Image */}
        <div className="mb-16 md:mb-20">
          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            <img
              src={methodologyImageUrl}
              alt="Método Elevare"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="bg-gradient-to-br from-[#f5f3f0] to-white border border-[#e0d9d0] rounded-xl p-8 h-full hover:shadow-lg transition-all duration-300 group">
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#c86907] text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-4xl mb-4">{step.icon}</div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#2f2f2f] mb-3">{step.title}</h3>
                <p className="text-[#6b7c6a] leading-relaxed mb-4">{step.description}</p>

                {/* Arrow indicator */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -bottom-8 left-1/2 transform -translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-[#c86907] rotate-90" />
                  </div>
                )}
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-20 text-center">
          <p className="text-lg text-[#6b7c6a] mb-6">
            Pronto para transformar a experiência do seu paciente?
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contato');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block bg-[#4a644e] hover:bg-[#6b7c6a] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            Marque uma Reunião Comigo
          </button>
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
          d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="#f5f3f0"
          opacity="0.3"
        ></path>
      </svg>
    </section>
  );
}
