import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

/**
 * Testimonials Section Component
 * Design: Elevação Moderna Orgânica
 * - Client testimonials with ratings
 * - Professional presentation
 * - Trust building
 */

interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
}

export default function TestimonialsSection({ testimonialBgUrl }: { testimonialBgUrl: string }) {
  const testimonials: Testimonial[] = [
    {
      name: 'Dra. Beatriz Santos',
      role: 'Diretora',
      company: 'Clínica Derma Premium',
      text: 'O trabalho da Fufa foi transformador. Aumentamos a retenção de pacientes em 67% e o NPS subiu para 89. Recomendo para todas as clínicas!',
      rating: 5,
      avatar: '👩‍⚕️',
    },
    {
      name: 'Dr. Rafael Gomes',
      role: 'Gerente Geral',
      company: 'Clínica Sorriso Perfeito',
      text: 'A metodologia Elevare nos ajudou a entender realmente o que os pacientes queriam. Triplicamos o valor médio por paciente em 8 meses.',
      rating: 5,
      avatar: '👨‍⚕️',
    },
    {
      name: 'Fernanda Costa',
      role: 'Administradora',
      company: 'Clínica Beleza Integrada',
      text: 'Implementar o Elevare foi a melhor decisão que tomamos. Reduzimos o tempo de espera em 40% e aumentamos agendamentos em 52%.',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      name: 'Dr. Lucas Mendes',
      role: 'Diretor Clínico',
      company: 'Clínica Reabilitação +',
      text: 'Fufa entende profundamente o setor de saúde. O programa de acompanhamento pós-atendimento aumentou nossa taxa de conclusão de tratamentos em 58%.',
      rating: 5,
      avatar: '👨‍⚕️',
    },
    {
      name: 'Carla Oliveira',
      role: 'Diretora Administrativa',
      company: 'Clínica Mulher Integral',
      text: 'O NPS da nossa clínica chegou a 95! Nossos pacientes se sentem verdadeiramente cuidados e valorizados. O impacto foi extraordinário.',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      name: 'Dr. André Ferreira',
      role: 'Oftalmologista e Gestor',
      company: 'Clínica Visão Clara',
      text: 'Reduzimos desistências em 65% e a produtividade da equipe aumentou 42%. Fufa é uma consultora que realmente entrega resultados.',
      rating: 5,
      avatar: '👨‍⚕️',
    },
  ];

  return (
    <section id="depoimentos" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${testimonialBgUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>
      </div>

      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
      <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Depoimentos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
            O Que Gestores de Clínicas Dizem
          </h2>
          <p className="text-lg text-[#6b7c6a] max-w-2xl mx-auto leading-relaxed">
            Histórias de sucesso de empresas que transformaram sua experiência do cliente
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="group relative bg-white border border-[#e0d9d0] rounded-xl p-8 hover:border-[#c86907] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#c86907] text-[#c86907]" />
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-[#2f2f2f] leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#e0d9d0]">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-[#2f2f2f]">{testimonial.name}</p>
                  <p className="text-sm text-[#6b7c6a]">{testimonial.role}</p>
                  <p className="text-xs text-[#c86907] font-semibold">{testimonial.company}</p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#c86907]/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-300"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
