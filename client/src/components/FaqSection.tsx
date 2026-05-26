import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * FAQ Section Component
 * Design: Elevação Moderna Orgânica
 * - Perguntas frequentes sobre os ebooks e o Método Elevare
 * - Accordion com animação suave
 * - Reduz objeções e aumenta conversão
 */

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'Os ebooks são em qual formato? Como vou receber?',
    answer: 'Todos os ebooks são entregues em formato PDF, de alta qualidade e otimizados para leitura em qualquer dispositivo — celular, tablet ou computador. Após a confirmação do pagamento pela Hotmart, você recebe o acesso imediatamente no e-mail cadastrado.',
  },
  {
    question: 'Para quem são indicados esses materiais?',
    answer: 'Os ebooks do Método Elevare são indicados para qualquer profissional da área de saúde e estética que tenha uma clínica — médicos, dentistas, fisioterapeutas, psicólogos, nutricionistas, dermatologistas, esteticistas, e muitos outros. Se você atende pacientes e quer transformar a experiência que eles vivem na sua clínica, este material foi feito para você. Também é indicado para coordenadores e líderes de equipe que querem criar uma cultura de excelência no atendimento.',
  },
  {
    question: 'Preciso ter experiência em gestão para aplicar o conteúdo?',
    answer: 'Não. Os materiais foram criados com linguagem acessível e foco em aplicação prática imediata. Cada ebook traz passo a passo, scripts prontos e checklists que podem ser implementados na semana seguinte à leitura, independentemente do seu nível de experiência em gestão.',
  },
  {
    question: 'Qual a diferença entre comprar os ebooks individuais e o Combo Elevare?',
    answer: 'Os ebooks individuais permitem que você escolha exatamente o tema que precisa resolver agora. O Combo Elevare Completo reúne todos os 8 ebooks por um valor especial (economia de R$ 196) e ainda inclui bônus exclusivos: Checklist de Implementação Elevare e Templates Prontos para WhatsApp e E-mail. É a opção ideal para quem quer transformar a clínica de forma sistêmica.',
  },
  {
    question: 'Posso parcelar a compra?',
    answer: 'Sim! Todos os ebooks e o Combo podem ser parcelados em até 12x no cartão de crédito pela plataforma Hotmart. Também aceitamos Pix (à vista) e Boleto Bancário.',
  },
  {
    question: 'Existe garantia de satisfação?',
    answer: 'Sim. A Hotmart oferece garantia de 7 dias para todos os produtos digitais. Se por qualquer motivo você não ficar satisfeita com o conteúdo, basta solicitar o reembolso dentro desse prazo e o valor será devolvido integralmente, sem perguntas.',
  },
  {
    question: 'Posso usar o conteúdo para treinar minha equipe?',
    answer: 'Com certeza! Os materiais foram pensados exatamente para isso. O Manual do Colaborador e o Script de Atendimento no WhatsApp, por exemplo, são ferramentas práticas para onboarding e treinamento de equipe. Você pode compartilhar internamente com toda a sua equipe.',
  },
  {
    question: 'Fufa Abbas oferece suporte após a compra?',
    answer: 'Os ebooks são materiais de autoestudo com conteúdo completo e autoexplicativo. Para quem deseja acompanhamento personalizado e implementação guiada do Método Elevare na sua clínica, Fufa oferece consultoria individual — entre em contato pelo formulário de contato ou pelo Instagram para saber mais.',
  },
];

function FaqItem({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#e0d9d0] last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`text-base font-semibold leading-snug transition-colors ${isOpen ? 'text-[#4a644e]' : 'text-[#2f2f2f] group-hover:text-[#4a644e]'}`}>
          {item.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-all duration-300 ${
            isOpen ? 'rotate-180 text-[#c86907]' : 'text-[#9aaa9a] group-hover:text-[#4a644e]'
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-[#6b7c6a] text-sm leading-relaxed pb-5">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-[#c86907] uppercase tracking-wider">Dúvidas</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2f2f2f] mt-4 mb-5 leading-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-[#6b7c6a] leading-relaxed">
              Tudo o que você precisa saber antes de investir no Método Elevare.
            </p>
          </div>

          {/* Accordion */}
          <div className="bg-[#faf8f5] rounded-2xl px-6 md:px-10 divide-y-0 border border-[#e0d9d0]">
            {faqs.map((faq, index) => (
              <FaqItem
                key={index}
                item={faq}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            ))}
          </div>

          {/* CTA abaixo do FAQ */}
          <div className="mt-12 text-center bg-gradient-to-br from-[#4a644e] to-[#3a5040] rounded-2xl p-8 md:p-10">
            <p className="text-[#e8e0d5] text-sm font-semibold uppercase tracking-wider mb-3">Ainda tem dúvidas?</p>
            <h3 className="text-2xl font-bold text-white mb-4">
              Fale diretamente com a Fufa Abbas
            </h3>
            <p className="text-[#c8d8c8] text-sm leading-relaxed mb-6">
              Respondo pessoalmente pelo Instagram ou pelo formulário de contato. Será um prazer ajudar você a escolher o material certo para a sua clínica.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://www.instagram.com/fufaabbas/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#c86907] hover:bg-[#a85a06] text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Instagram
              </a>
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-colors border border-white/20"
              >
                Formulário de Contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
