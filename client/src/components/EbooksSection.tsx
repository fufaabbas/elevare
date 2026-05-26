import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Star, Gift } from 'lucide-react';

/**
 * Ebooks Section Component
 * Design: Elevação Moderna Orgânica
 * - Showcase all ebooks and combo
 * - Links diretos para a Hotmart (parcelamento em até 12x, Pix, Boleto)
 * - Grid layout with hover effects
 * - Magnetic, persuasive copy that generates desire
 */

interface EbookItem {
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  icon: string;
  hotmartUrl: string;
  isCombo?: boolean;
  badge?: string;
}

const ebooks: EbookItem[] = [
  {
    title: 'Combo Elevare Completo',
    description: 'A solução completa. 8 ebooks + bônus exclusivos: Checklist de Implementação e Templates Prontos. Implemente o sistema Elevare inteiro e veja sua clínica se transformar em uma máquina de satisfação e crescimento.',
    price: 'R$ 397',
    originalPrice: 'R$ 593',
    icon: '🎁',
    hotmartUrl: 'https://go.hotmart.com/K105043365L?dp=1',
    isCombo: true,
    badge: 'Mais Completo',
  },
  {
    title: 'Clínica que Encanta',
    description: 'Descubra os 7 elementos que transformam uma clínica comum em um destino que pacientes indicam com entusiasmo. Aumente sua reputação e ocupe a mente dos seus pacientes muito antes deles chegarem.',
    price: 'R$ 67',
    icon: '✨',
    hotmartUrl: 'https://go.hotmart.com/P105029311H?dp=1',
  },
  {
    title: 'Paciente para Sempre',
    description: 'O sistema que converte pacientes de primeira consulta em clientes que voltam por 10 anos. Aprenda a criar laços emocionais que transcendem o procedimento e geram lealdade inquebrantável.',
    price: 'R$ 77',
    icon: '❤️',
    hotmartUrl: 'https://go.hotmart.com/P105030306S?dp=1',
  },
  {
    title: 'Gestão de Crise',
    description: 'Quando uma reclamação chega, ela pode destruir sua reputação ou criar um cliente ainda mais leal. Saiba exatamente o que fazer para transformar momentos de tensão em oportunidades de ouro.',
    price: 'R$ 77',
    icon: '🛡️',
    hotmartUrl: 'https://go.hotmart.com/F105031002V?dp=1',
  },
  {
    title: 'Liderança que Transforma',
    description: 'Sua equipe é o coração da experiência do paciente. Aprenda a liderar de forma que inspire compromisso genuíno, reduza rotatividade e multiplique a qualidade do atendimento em toda a clínica.',
    price: 'R$ 77',
    icon: '🚀',
    hotmartUrl: 'https://go.hotmart.com/D105043033R?dp=1',
  },
  {
    title: 'Manual do Colaborador',
    description: 'Onboarding é a primeira experiência que define tudo. Tenha um processo que integra novos colaboradores com propósito, clareza e alinhamento à cultura Elevare desde o dia 1.',
    price: 'R$ 67',
    icon: '📖',
    hotmartUrl: 'https://go.hotmart.com/E105043571U?dp=1',
  },
  {
    title: 'Script de Valor',
    description: 'Pare de vender procedimentos. Comece a vender transformações. Estes scripts comprovados comunicam o verdadeiro valor do seu trabalho e justificam preços premium sem objeções.',
    price: 'R$ 67',
    icon: '💬',
    hotmartUrl: 'https://go.hotmart.com/F105043156K?dp=1',
  },
  {
    title: 'Script de Atendimento no WhatsApp',
    description: 'WhatsApp é onde seus pacientes vivem. Tenha mensagens prontas que qualificam leads, confirmam agendamentos e criam expectativa positiva antes do atendimento acontecer.',
    price: 'R$ 47',
    icon: '📱',
    hotmartUrl: 'https://go.hotmart.com/D105043240R?dp=1',
  },
  {
    title: 'Script de Pós Consulta',
    description: 'O pós-atendimento define se o paciente volta ou vira concorrência. Saiba exatamente o que enviar, quando enviar e como transformar satisfação em indicações espontâneas.',
    price: 'R$ 47',
    icon: '📞',
    hotmartUrl: 'https://go.hotmart.com/A105043296A?dp=1',
  },
];

function EbookCard({ ebook }: { ebook: EbookItem }) {
  return (
    <Card
      className={`h-full flex flex-col p-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border ${
        ebook.isCombo
          ? 'bg-gradient-to-br from-[#4a644e] to-[#3a5040] border-[#c86907] shadow-lg relative overflow-hidden'
          : 'bg-white border-[#e0d9d0] hover:border-[#c86907]'
      }`}
    >
      {/* Badge */}
      {ebook.badge && (
        <div className="absolute top-4 right-4 bg-[#c86907] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-3 h-3" />
          {ebook.badge}
        </div>
      )}

      {/* Icon */}
      <div className="text-5xl mb-4">{ebook.icon}</div>

      {/* Title */}
      <h3
        className={`text-xl font-bold mb-3 leading-tight ${
          ebook.isCombo ? 'text-white' : 'text-[#2f2f2f]'
        }`}
      >
        {ebook.title}
      </h3>

      {/* Description */}
      <p
        className={`text-sm leading-relaxed mb-6 flex-1 ${
          ebook.isCombo ? 'text-[#e8e0d5]' : 'text-[#6b7c6a]'
        }`}
      >
        {ebook.description}
      </p>

      {/* Combo bonus list */}
      {ebook.isCombo && (
        <div className="mb-6 space-y-2">
          <p className="text-[#e8e0d5] text-xs font-semibold uppercase tracking-wide">Bônus inclusos:</p>
          <div className="space-y-1">
            {['Checklist de Implementação Elevare', 'Templates Prontos para WhatsApp e E-mail'].map((bonus) => (
              <div key={bonus} className="flex items-start gap-2 text-xs text-[#d4e8d5]">
                <Gift className="w-3 h-3 mt-0.5 flex-shrink-0 text-[#c86907]" />
                <span>{bonus}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div className="mb-4">
        {ebook.originalPrice && (
          <p className={`text-sm line-through mb-1 ${ebook.isCombo ? 'text-[#a0b4a0]' : 'text-gray-400'}`}>
            {ebook.originalPrice}
          </p>
        )}
        <p className={`text-3xl font-bold ${ebook.isCombo ? 'text-[#c86907]' : 'text-[#4a644e]'}`}>
          {ebook.price}
        </p>
      </div>

      {/* CTA Button */}
      <a href={ebook.hotmartUrl} target="_blank" rel="noopener noreferrer" className="block">
        <Button
          className={`w-full py-3 font-semibold rounded-xl transition-all duration-200 ${
            ebook.isCombo
              ? 'bg-[#c86907] hover:bg-[#a85a06] text-white'
              : 'bg-[#4a644e] hover:bg-[#3a5040] text-white'
          }`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {ebook.isCombo ? 'Comprar Combo' : 'Comprar Agora'}
        </Button>
      </a>
    </Card>
  );
}

export default function EbooksSection() {
  const combo = ebooks.find((e) => e.isCombo);
  const individual = ebooks.filter((e) => !e.isCombo);

  return (
    <section id="ebooks" className="relative py-20 md:py-32 bg-gradient-to-b from-white to-[#f5f3f0] overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Recursos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] mt-4 mb-6 leading-tight">
            Ebooks Elevare
          </h2>
          <p className="text-lg text-[#6b7c6a] max-w-2xl mx-auto leading-relaxed">
            Conhecimento prático e aplicável para transformar a experiência do paciente em sua clínica. Parcelamento em até 12x, Pix e Boleto.
          </p>
        </div>

        {/* Combo Destaque */}
        {combo && (
          <div className="mb-12 max-w-3xl mx-auto">
            <EbookCard ebook={combo} />
          </div>
        )}

        {/* Divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-[#e0d9d0]" />
          <span className="text-sm text-[#6b7c6a] font-medium whitespace-nowrap">Ou adquira individualmente</span>
          <div className="flex-1 h-px bg-[#e0d9d0]" />
        </div>

        {/* Individual Ebooks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {individual.map((ebook) => (
            <EbookCard key={ebook.title} ebook={ebook} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center">
          <p className="text-sm text-[#6b7c6a]">
            🔒 Pagamento seguro via Hotmart · Parcelamento em até 12x · Pix e Boleto disponíveis · Acesso imediato após confirmação
          </p>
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
          fill="white"
          opacity="0.3"
        ></path>
      </svg>
    </section>
  );
}
