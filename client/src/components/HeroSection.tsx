import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const logoUrl = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png';

/**
 * Hero Section Component
 * Design: Elevação Moderna Orgânica
 * - Mobile: logo CDN acima da foto, gradiente escuro forte na base (pés),
 *   frase impactante sobreposta em branco/laranja
 * - Desktop: layout assimétrico texto esquerda / imagem direita
 */

interface HeroSectionProps {
  heroImageUrl: string;
}

export default function HeroSection({ heroImageUrl }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pt-12 md:pt-20 pb-12 md:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f5f3f0] via-white to-[#e8e0d5] opacity-50 -z-10"></div>

      <div className="container">

        {/* Mobile-only: Logo CDN centralizado acima da foto */}
        <div className="flex justify-center mb-5 md:hidden">
          <img
            src={logoUrl}
            alt="Elevare"
            className="h-12 w-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content — aparece abaixo da foto no mobile */}
          <div className="flex flex-col justify-center space-y-6 order-2 md:order-1">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">
                  Transforme sua Clínica
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[#2f2f2f]">
                Transforme a <span className="text-[#4a644e]">Experiência</span> do Paciente
              </h1>
              <p className="text-lg md:text-xl text-[#6b7c6a] leading-relaxed max-w-lg">
                Sou Fufa Abbas, estrategista em experiência do cliente especializada em clínicas de saúde e estética. Criei o Método Elevare para transformar o momento do atendimento em uma experiência memorável que faz o paciente se sentir no lugar certo.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => {
                  const element = document.querySelector('#contato');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#c86907] hover:bg-[#b85a00] text-white font-semibold px-8 py-3 rounded-lg flex items-center gap-2 transition-all duration-300 hover:shadow-lg group"
              >
                Agende uma Reunião Comigo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                className="border-2 border-[#4a644e] text-[#4a644e] hover:bg-[#4a644e] hover:text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
              >
                Saiba Mais
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-[#e0d9d0]">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#4a644e]">18+</p>
                <p className="text-sm text-[#6b7c6a]">Anos na área da saúde</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#4a644e]">50+</p>
                <p className="text-sm text-[#6b7c6a]">Clínicas impactadas</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-[#4a644e]">Elevare™</p>
                <p className="text-sm text-[#6b7c6a]">Método proprietário</p>
              </div>
            </div>
          </div>

          {/* Right Image — aparece primeiro no mobile */}
          <div className="relative order-1 md:order-2">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroImageUrl}
                alt="Fufa Abbas - Estrategista de Experiência do Cliente"
                className="w-full h-auto object-cover block"
              />

              {/* Gradiente escuro forte na base — cobre os pés com elegância */}
              <div
                className="absolute bottom-0 left-0 right-0 rounded-b-2xl"
                style={{
                  height: '55%',
                  background:
                    'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.65) 40%, rgba(10,10,10,0.15) 75%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Frase impactante — visível apenas no mobile, sobreposta no gradiente */}
              <div className="absolute bottom-0 left-0 right-0 px-6 pb-7 pt-10 md:hidden">
                <p
                  className="font-extrabold leading-tight drop-shadow-2xl"
                  style={{
                    fontSize: '1.45rem',
                    color: '#ffffff',
                    letterSpacing: '-0.01em',
                    textShadow: '0 2px 12px rgba(0,0,0,0.7)',
                  }}
                >
                  Sua clínica não perde pacientes por falta de técnica.
                </p>
                <p
                  className="font-extrabold leading-tight mt-1 drop-shadow-2xl"
                  style={{
                    fontSize: '1.45rem',
                    color: '#f5a623',
                    letterSpacing: '-0.01em',
                    textShadow: '0 2px 12px rgba(0,0,0,0.7)',
                  }}
                >
                  Perde por falta de experiência.
                </p>
                <p
                  className="mt-3 leading-relaxed drop-shadow"
                  style={{
                    fontSize: '1.05rem',
                    color: 'rgba(255,255,255,0.90)',
                    textShadow: '0 1px 6px rgba(0,0,0,0.6)',
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: 'italic',
                    fontWeight: 500,
                    letterSpacing: '0.02em',
                  }}
                >
                  O Método Elevare muda isso.
                </p>
              </div>

              {/* Hover overlay sutil — desktop apenas */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#4a644e]/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 hidden md:block rounded-2xl"></div>
            </div>

            {/* Floating accent elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#c86907] rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#8fbc8f] rounded-full opacity-10 blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Decorative SVG divider at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full h-auto"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ transform: 'translateY(1px)' }}
      >
        <path
          d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="#f5f3f0"
          opacity="0.5"
        ></path>
      </svg>
    </section>
  );
}
