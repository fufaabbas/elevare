import { Card } from '@/components/ui/card';
import { Lightbulb, Users, Zap, BarChart3, Layers, Target } from 'lucide-react';

/**
 * Services Section Component
 * Design: Elevação Moderna Orgânica
 * - Grid layout with service cards
 * - Icons and descriptions
 * - Hover effects with elevation
 */

interface ServiceCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

export default function ServicesSection() {
  const services: ServiceCard[] = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Consultoria Estratégica',
      description: 'Orientação estratégica personalizada para transformar a experiência do paciente em diferencial competitivo da sua clínica.',
      color: 'from-[#c86907] to-[#e8a76f]',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Diagnóstico da Experiência',
      description: 'Análise profunda de todos os pontos de contato do paciente com sua clínica, identificando oportunidades de melhoria.',
      color: 'from-[#4a644e] to-[#6b7c6a]',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Método Elevare™',
      description: 'Framework proprietário que une psicologia do consumidor, design de experiência e comunicação premium.',
      color: 'from-[#8fbc8f] to-[#a8d4a8]',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Ebooks Especializados',
      description: 'Materiais práticos e aprofundados sobre experiência do paciente para implementação imediata.',
      color: 'from-[#d3a086] to-[#e8b8a0]',
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Estratégia de Retenção',
      description: 'Desenvolvimento de programas para transformar pacientes em clientes recorrentes e promotores da marca.',
      color: 'from-[#6b7c6a] to-[#8a9a8e]',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Acompanhamento',
      description: 'Suporte contínuo para garantir a implementação efetiva das estratégias e alcançar resultados mensuráveis.',
      color: 'from-[#c86907] to-[#d97f1a]',
    },
  ];

  return (
    <section id="servicos" className="relative py-20 md:py-32 bg-[#f5f3f0] overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] mt-4 mb-6 leading-tight">
            Meus Serviços
          </h2>
          <p className="text-lg text-[#6b7c6a] max-w-2xl mx-auto leading-relaxed">
            Consultoria, diagnóstico e ebooks para transformar a experiência do paciente em sua clínica
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden bg-white border border-[#e0d9d0] hover:border-[#c86907] rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 -z-10`}
              ></div>

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-lg bg-gradient-to-br ${service.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#2f2f2f] mb-3 group-hover:text-[#4a644e] transition-colors">
                {service.title}
              </h3>
              <p className="text-[#6b7c6a] leading-relaxed">
                {service.description}
              </p>

              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#c86907]/10 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-300"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
