import { useState } from 'react';
import { trpc } from '@/lib/trpc';

const LOGO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png';

// ─── Afirmações agrupadas por área ───────────────────────────────────────────
const AREAS = [
  {
    id: 'recepcao',
    label: 'Recepção & Primeiro Contato',
    subtitulo: 'Como o paciente é recebido antes e ao chegar na sua clínica.',
    afirmacoes: [
      { id: 'a1', texto: 'Minha equipe recebe cada paciente pelo nome, com sorriso e acolhimento padronizado.' },
      { id: 'a2', texto: 'O atendimento no WhatsApp da minha clínica é rápido, acolhedor e segue um padrão definido.' },
    ],
  },
  {
    id: 'consulta',
    label: 'Experiência Durante a Consulta',
    subtitulo: 'O que o paciente vive dentro do consultório.',
    afirmacoes: [
      { id: 'a3', texto: 'Minha equipe apresenta o plano de tratamento com clareza e o paciente entende o valor antes de ver o preço.' },
      { id: 'a4', texto: 'A experiência do paciente é consistente independentemente de qual profissional o atende.' },
    ],
  },
  {
    id: 'pos_atendimento',
    label: 'Pós-Atendimento & Retenção',
    subtitulo: 'O que acontece depois que o paciente vai embora.',
    afirmacoes: [
      { id: 'a5', texto: 'Temos um processo estruturado de follow-up: mensagem de acompanhamento, reagendamento e cuidado contínuo.' },
      { id: 'a6', texto: 'Quando um paciente some, identificamos e entramos em contato ativamente para reativá-lo.' },
    ],
  },
  {
    id: 'equipe',
    label: 'Equipe & Cultura',
    subtitulo: 'Como sua equipe contribui para a experiência do paciente.',
    afirmacoes: [
      { id: 'a7', texto: 'Toda a minha equipe, da recepção ao clínico, entende que faz parte da experiência do paciente.' },
      { id: 'a8', texto: 'Temos protocolo claro para lidar com reclamações e situações difíceis com pacientes.' },
    ],
  },
  {
    id: 'retencao',
    label: 'Retenção & Fidelização',
    subtitulo: 'Como sua clínica transforma pacientes em promotores.',
    afirmacoes: [
      { id: 'a9', texto: 'Minha clínica tem um processo ativo para transformar pacientes satisfeitos em indicadores: pedimos avaliações, incentivamos indicações e reconhecemos quem nos indica.' },
      { id: 'a10', texto: 'Consigo identificar quando um paciente está em risco de abandono e tenho uma ação planejada para reconquistá-lo antes que ele suma.' },
    ],
  },
];

const TODAS_AFIRMACOES = AREAS.flatMap(a =>
  a.afirmacoes.map(af => ({ ...af, areaId: a.id, areaLabel: a.label }))
);
const TOTAL = TODAS_AFIRMACOES.length; // 10
const SCORE_MAX = TOTAL * 10; // 100

// ─── Perfis ──────────────────────────────────────────────────────────────────
function getPerfil(score: number) {
  const pct = score / SCORE_MAX;
  if (pct < 0.4) return 'risco';
  if (pct < 0.7) return 'transicao';
  return 'elevare';
}

const PERFIS = {
  risco: {
    titulo: 'Clínica em Alerta',
    subtitulo: 'Sua clínica tem potencial, mas está perdendo pacientes em pontos críticos da jornada.',
    cor: '#c0392b',
    corBg: '#fff5f5',
    emoji: '⚠️',
  },
  transicao: {
    titulo: 'Clínica em Transição',
    subtitulo: 'Você já tem boas práticas, mas a experiência ainda é inconsistente. Pequenos ajustes geram grande resultado.',
    cor: '#e67e22',
    corBg: '#fffbf0',
    emoji: '🔧',
  },
  elevare: {
    titulo: 'Clínica Elevare',
    subtitulo: 'Sua clínica já opera com consciência de experiência. O próximo passo é sistematizar e escalar.',
    cor: '#4a644e',
    corBg: '#f0f7f1',
    emoji: '🌿',
  },
};

function getAnaliseArea(areaId: string, pct: number) {
  const analises: Record<string, { forte: string; atencao: string; critico: string }> = {
    recepcao: {
      forte: 'Sua recepção e atendimento no WhatsApp são pontos fortes. O paciente sente acolhimento desde o primeiro contato, o que reduz cancelamentos e aumenta a taxa de retorno.',
      atencao: 'A recepção funciona, mas depende de quem está presente. Padronizar o acolhimento e o atendimento no WhatsApp vai criar consistência e transmitir mais profissionalismo.',
      critico: 'O primeiro contato com sua clínica está gerando uma impressão abaixo do esperado. Pacientes decidem se voltam nos primeiros minutos e sua recepção e WhatsApp precisam de atenção urgente.',
    },
    consulta: {
      forte: 'A experiência durante a consulta é um ponto forte. Sua equipe apresenta valor com clareza e o atendimento é consistente, o que se traduz em mais aceitação de tratamentos e menos objeções de preço.',
      atencao: 'A consulta em si é boa, mas a apresentação do plano de tratamento e a consistência entre profissionais ainda têm espaço para melhorar. Isso impacta diretamente a conversão e a percepção de valor.',
      critico: 'A experiência durante a consulta está custando pacientes e receita. Quando o paciente não entende o valor do tratamento ou percebe atendimentos desiguais, ele não volta e não indica.',
    },
    pos_atendimento: {
      forte: 'Seu pós-atendimento é estruturado e proativo. Isso é raro e é exatamente o que transforma paciente eventual em paciente fiel. Você está construindo uma base sólida de retenção.',
      atencao: 'O pós-atendimento existe, mas não é sistemático. Um processo simples de acompanhamento e reativação pode recuperar receita que você está deixando na mesa.',
      critico: 'Sua clínica está perdendo pacientes silenciosamente. Sem pós-atendimento estruturado, cada paciente que vai embora tem alta chance de não voltar. Esse é provavelmente o maior vazamento de receita da sua clínica.',
    },
    equipe: {
      forte: 'Sua equipe entende o papel dela na experiência do paciente e sabe lidar com situações difíceis. Isso cria uma cultura de cuidado que o paciente percebe e que diferencia sua clínica.',
      atencao: 'A equipe clínica tem consciência de experiência, mas o time de apoio ainda precisa de alinhamento. A experiência do paciente é construída por todos, da recepção ao financeiro.',
      critico: 'Sua equipe ainda não foi preparada para ser parte ativa da experiência do paciente. Sem cultura e protocolo de crise, a clínica fica vulnerável a perdas de reputação e de pacientes que poderiam ser reconquistados.',
    },
    retencao: {
      forte: 'Sua clínica já trabalha a fidelização de forma ativa. Pacientes satisfeitos viram promotores e o ciclo de indicações funciona. Isso reduz o custo de aquisição e cria crescimento sustentável.',
      atencao: 'Você tem pacientes satisfeitos, mas ainda não tem um processo estruturado para transformar essa satisfação em indicações e retorno ativo. Pequenas ações sistemáticas mudam esse cenário.',
      critico: 'Sua clínica está deixando valor na mesa. Pacientes que já confiam em você são o ativo mais valioso e, sem um processo de retenção e fidelização, cada um que sai representa receita perdida e uma indicação que nunca vai acontecer.',
    },
  };
  if (pct >= 0.7) return analises[areaId].forte;
  if (pct >= 0.4) return analises[areaId].atencao;
  return analises[areaId].critico;
}

// ─── Slider customizado ───────────────────────────────────────────────────────
function SliderAfirmacao({
  afirmacao,
  valor,
  onChange,
}: {
  afirmacao: { id: string; texto: string };
  valor: number;
  onChange: (id: string, v: number) => void;
}) {
  const pct = (valor / 10) * 100;

  return (
    <div
      className="rounded-2xl p-6 mb-4"
      style={{ background: '#ffffff', border: '1.5px solid #e8ede9', boxShadow: '0 2px 8px rgba(74,100,78,0.06)' }}
    >
      <p className="text-base font-semibold mb-5 leading-snug" style={{ color: '#1a2e1c' }}>
        {afirmacao.texto}
      </p>

      <div className="flex items-start justify-between mb-3">
        <span className="text-xs" style={{ color: '#a0aec0' }}>
          Totalmente<br />falso
        </span>
        <span className="text-xs text-right" style={{ color: '#a0aec0' }}>
          Totalmente<br />verdadeiro
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* Slider */}
        <div className="relative flex-1">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={valor}
            onChange={e => onChange(afirmacao.id, Number(e.target.value))}
            className="w-full appearance-none h-1.5 rounded-full outline-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #c86907 0%, #c86907 ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
            }}
          />
          <style>{`
            input[type=range]::-webkit-slider-thumb {
              -webkit-appearance: none;
              width: 22px;
              height: 22px;
              border-radius: 50%;
              background: #ffffff;
              border: 3px solid #c86907;
              box-shadow: 0 2px 6px rgba(200,105,7,0.25);
              cursor: pointer;
            }
            input[type=range]::-moz-range-thumb {
              width: 22px;
              height: 22px;
              border-radius: 50%;
              background: #ffffff;
              border: 3px solid #c86907;
              box-shadow: 0 2px 6px rgba(200,105,7,0.25);
              cursor: pointer;
            }
          `}</style>
        </div>

        {/* Número em destaque */}
        <div
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl"
          style={{ background: '#4a644e', color: '#ffffff' }}
        >
          {valor}
        </div>
      </div>
    </div>
  );
}

// ─── Componente principal ────────────────────────────────────────────────────
export default function Diagnostico() {
  const [etapa, setEtapa] = useState<'intro' | 'perguntas' | 'captura' | 'resultado'>('intro');
  const [respostas, setRespostas] = useState<Record<string, number>>(
    Object.fromEntries(TODAS_AFIRMACOES.map(a => [a.id, 5]))
  );
  const [lead, setLead] = useState({ nome: '', telefone: '', email: '' });
  const [leadErros, setLeadErros] = useState({ nome: '', telefone: '', email: '' });

  const salvarLead = trpc.diagnostico.salvarLead.useMutation();

  const scoreTotal = Object.values(respostas).reduce((a, b) => a + b, 0);
  const perfil = getPerfil(scoreTotal);
  const perfilData = PERFIS[perfil];

  const scoresPorArea = AREAS.map(area => {
    const scoreArea = area.afirmacoes.reduce((acc, af) => acc + (respostas[af.id] ?? 5), 0);
    const maxArea = area.afirmacoes.length * 10;
    return { ...area, scoreArea, maxArea, pct: scoreArea / maxArea };
  });

  function handleSlider(id: string, valor: number) {
    setRespostas(prev => ({ ...prev, [id]: valor }));
  }

  async function handleEnviarLead() {
    const erros = { nome: '', telefone: '', email: '' };
    if (lead.nome.trim().length < 2) erros.nome = 'Informe seu nome completo';
    if (lead.telefone.replace(/\D/g, '').length < 10) erros.telefone = 'Informe um telefone válido com DDD';
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(lead.email)) erros.email = 'Informe um e-mail válido';
    setLeadErros(erros);
    if (erros.nome || erros.telefone || erros.email) return;

    const scores = AREAS.map(area => ({
      id: area.id,
      score: area.afirmacoes.reduce((acc, af) => acc + (respostas[af.id] ?? 5), 0),
    }));

    // Converter score de 0-80 para 0-32 para compatibilidade com banco existente
    const scoreTotalNorm = Math.round((scoreTotal / SCORE_MAX) * 32);
    const perfilFinal = getPerfil(scoreTotal);

    try {
      await salvarLead.mutateAsync({
        nome: lead.nome.trim(),
        telefone: lead.telefone.trim(),
        email: lead.email.trim(),
        scoreTotal: scoreTotalNorm,
        perfil: perfilFinal,
        scoreRecepcao: Math.round((scores.find(a => a.id === 'recepcao')?.score ?? 0) / 20 * 8),
        scoreConsulta: Math.round((scores.find(a => a.id === 'consulta')?.score ?? 0) / 20 * 8),
        scorePosAtendimento: Math.round((scores.find(a => a.id === 'pos_atendimento')?.score ?? 0) / 20 * 8),
        scoreEquipe: Math.round((scores.find(a => a.id === 'equipe')?.score ?? 0) / 20 * 8),
      });
    } catch (_) {
      // mesmo com erro, mostra o resultado
    }
    setEtapa('resultado');
  }

  // ── INTRO ──────────────────────────────────────────────────────────────────
  if (etapa === 'intro') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
        style={{ background: 'linear-gradient(135deg, #f9f6f1 0%, #f0f7f1 100%)' }}>
        <div className="w-full max-w-lg text-center">
          <img src={LOGO_URL} alt="Elevare" className="h-12 mx-auto mb-8" />
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: '#c86907' }}>
            Diagnóstico Gratuito
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight"
            style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
            Sua clínica está perdendo pacientes sem perceber?
          </h1>
          <p className="text-base mb-3" style={{ color: '#4a5568' }}>
            Avalie 10 afirmações sobre a experiência do paciente na sua clínica e descubra exatamente onde estão os pontos de melhoria.
          </p>
          <p className="text-sm mb-8" style={{ color: '#718096' }}>
            Leva menos de 3 minutos. Resultado imediato com análise por área.
          </p>
          <button
            onClick={() => setEtapa('perguntas')}
            className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-transform hover:scale-105 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #4a644e, #3a5040)' }}>
            Iniciar diagnóstico →
          </button>
          <p className="text-xs mt-4" style={{ color: '#a0aec0' }}>
            Gratuito. Resultado na hora. Sem compromisso.
          </p>
        </div>
      </div>
    );
  }

  // ── PERGUNTAS (todas de uma vez, agrupadas por área) ───────────────────────
  if (etapa === 'perguntas') {
    const totalRespondidas = Object.values(respostas).filter(v => v !== 5).length;
    const progresso = (totalRespondidas / TOTAL) * 100;

    return (
      <div className="min-h-screen px-4 py-10"
        style={{ background: 'linear-gradient(135deg, #f9f6f1 0%, #f0f7f1 100%)' }}>
        <div className="max-w-xl mx-auto">

          {/* Header fixo */}
          <div className="flex items-center justify-between mb-6">
            <img src={LOGO_URL} alt="Elevare" className="h-8" />
            <span className="text-xs font-medium" style={{ color: '#718096' }}>
              {totalRespondidas} de {TOTAL} avaliados
            </span>
          </div>

          {/* Barra de progresso */}
          <div className="w-full h-1.5 rounded-full mb-8" style={{ background: '#e2e8f0' }}>
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progresso}%`, background: 'linear-gradient(90deg, #4a644e, #c86907)' }}
            />
          </div>

          {/* Título */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
              Avalie cada afirmação
            </h2>
            <p className="text-sm" style={{ color: '#718096' }}>
              Mova o slider de 0 (totalmente falso) a 10 (totalmente verdadeiro) para cada situação abaixo.
            </p>
          </div>

          {/* Áreas com afirmações */}
          {AREAS.map(area => (
            <div key={area.id} className="mb-10">
              {/* Cabeçalho da área */}
              <div className="mb-4">
                <span className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: '#c86907' }}>
                  {area.label}
                </span>
                <p className="text-sm mt-1" style={{ color: '#718096', fontStyle: 'italic' }}>
                  {area.subtitulo}
                </p>
              </div>

              {/* Sliders */}
              {area.afirmacoes.map(af => (
                <SliderAfirmacao
                  key={af.id}
                  afirmacao={af}
                  valor={respostas[af.id] ?? 5}
                  onChange={handleSlider}
                />
              ))}
            </div>
          ))}

          {/* Botão ver resultado */}
          <button
            onClick={() => setEtapa('captura')}
            className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-transform hover:scale-105 active:scale-95 mt-4"
            style={{ background: 'linear-gradient(135deg, #4a644e, #3a5040)' }}>
            Ver meu diagnóstico →
          </button>
          <p className="text-xs text-center mt-3" style={{ color: '#a0aec0' }}>
            Você pode ajustar os sliders antes de continuar.
          </p>
        </div>
      </div>
    );
  }

  // ── CAPTURA DE DADOS ────────────────────────────────────────────────────────
  if (etapa === 'captura') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
        style={{ background: 'linear-gradient(135deg, #f9f6f1 0%, #f0f7f1 100%)' }}>
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <img src={LOGO_URL} alt="Elevare" className="h-10 mx-auto mb-4" />
            <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: '#c86907' }}>Quase lá!</span>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
              Seu diagnóstico está pronto
            </h2>
            <p className="text-sm" style={{ color: '#718096' }}>
              Preencha seus dados para ver a análise completa da sua clínica.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: '#e8ede9' }}>
            <div className="flex flex-col gap-4">
              {[
                { key: 'nome', label: 'Seu nome completo', placeholder: 'Ex: Dra. Ana Silva', type: 'text' },
                { key: 'telefone', label: 'WhatsApp (com DDD)', placeholder: 'Ex: (11) 99999-9999', type: 'tel' },
                { key: 'email', label: 'E-mail', placeholder: 'seu@email.com', type: 'email' },
              ].map(campo => (
                <div key={campo.key}>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: '#1a2e1c' }}>
                    {campo.label}
                  </label>
                  <input
                    type={campo.type}
                    placeholder={campo.placeholder}
                    value={lead[campo.key as keyof typeof lead]}
                    onChange={e => setLead(prev => ({ ...prev, [campo.key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-colors"
                    style={{
                      borderColor: leadErros[campo.key as keyof typeof leadErros] ? '#e53e3e' : '#e2e8f0',
                      color: '#1a2e1c',
                    }}
                  />
                  {leadErros[campo.key as keyof typeof leadErros] && (
                    <p className="text-xs mt-1" style={{ color: '#e53e3e' }}>
                      {leadErros[campo.key as keyof typeof leadErros]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handleEnviarLead}
              disabled={salvarLead.isPending}
              className="w-full py-4 rounded-xl text-white font-bold text-base mt-6 transition-all"
              style={{ background: 'linear-gradient(135deg, #4a644e, #3a5040)', opacity: salvarLead.isPending ? 0.7 : 1 }}>
              {salvarLead.isPending ? 'Salvando...' : 'Ver meu resultado →'}
            </button>

            <p className="text-xs text-center mt-3" style={{ color: '#a0aec0' }}>
              Seus dados são confidenciais e não serão compartilhados.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── RESULTADO ──────────────────────────────────────────────────────────────
  const scorePct = Math.round((scoreTotal / SCORE_MAX) * 100);

  return (
    <div className="min-h-screen px-4 py-12"
      style={{ background: 'linear-gradient(135deg, #f9f6f1 0%, #f0f7f1 100%)' }}>
      <div className="max-w-2xl mx-auto">

        {/* Logo */}
        <div className="text-center mb-8">
          <img src={LOGO_URL} alt="Elevare" className="h-10 mx-auto" />
        </div>

        {/* Card de perfil */}
        <div className="rounded-2xl p-7 mb-8 text-center shadow-sm"
          style={{ background: perfilData.corBg, border: `2px solid ${perfilData.cor}22` }}>
          <div className="text-4xl mb-3">{perfilData.emoji}</div>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-2"
            style={{ color: '#c86907' }}>Seu resultado</span>
          <h2 className="text-2xl font-bold mb-2"
            style={{ color: perfilData.cor, fontFamily: "'Playfair Display', serif" }}>
            {perfilData.titulo}
          </h2>
          <p className="text-sm mb-5" style={{ color: '#4a5568' }}>{perfilData.subtitulo}</p>

          {/* Score geral */}
          <div className="flex items-center gap-3 max-w-xs mx-auto">
            <div className="flex-1 h-3 rounded-full overflow-hidden" style={{ background: '#e2e8f0' }}>
              <div
                className="h-3 rounded-full transition-all duration-1000"
                style={{ width: `${scorePct}%`, background: `linear-gradient(90deg, ${perfilData.cor}, #c86907)` }}
              />
            </div>
            <span className="text-sm font-bold" style={{ color: perfilData.cor }}>{scorePct}%</span>
          </div>
          <p className="text-xs mt-2" style={{ color: '#a0aec0' }}>Score geral de maturidade em experiência do paciente</p>
        </div>

        {/* Análise por área */}
        <h3 className="text-lg font-bold mb-5" style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
          Análise por área
        </h3>

        {scoresPorArea.map(area => {
          const pct = Math.round(area.pct * 100);
          const cor = area.pct >= 0.7 ? '#4a644e' : area.pct >= 0.4 ? '#e67e22' : '#c0392b';
          const label = area.pct >= 0.7 ? 'Ponto forte' : area.pct >= 0.4 ? 'Atenção' : 'Crítico';
          const analise = getAnaliseArea(area.id, area.pct);

          return (
            <div key={area.id} className="bg-white rounded-2xl p-6 mb-4 shadow-sm"
              style={{ border: `1.5px solid ${cor}33` }}>
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-sm" style={{ color: '#1a2e1c' }}>{area.label}</span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: `${cor}18`, color: cor }}>
                  {label} {pct}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full mb-4" style={{ background: '#e2e8f0' }}>
                <div
                  className="h-2 rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, background: cor }}
                />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#4a5568' }}>{analise}</p>
            </div>
          );
        })}

        {/* CTA */}
        <div className="rounded-2xl p-7 mt-6 text-center"
          style={{ background: 'linear-gradient(135deg, #1a2e1c, #2d4a30)' }}>
          <h3 className="text-xl font-bold mb-2 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Quer transformar esses resultados em ação?
          </h3>
          <p className="text-sm mb-5" style={{ color: '#a8c5ab' }}>
            Agende uma conversa gratuita de 30 minutos e veja como o Método Elevare pode ser aplicado na sua clínica.
          </p>
          <a
            href="/#contato"
            className="inline-block px-8 py-3.5 rounded-xl font-bold text-sm transition-transform hover:scale-105"
            style={{ background: '#c86907', color: '#ffffff' }}>
            Quero uma conversa gratuita →
          </a>
          <p className="text-xs mt-4" style={{ color: '#718096' }}>
            Sem compromisso. Sem pressão de venda.
          </p>
        </div>

        {/* Refazer */}
        <div className="text-center mt-6">
          <button
            onClick={() => {
              setEtapa('intro');
              setRespostas(Object.fromEntries(TODAS_AFIRMACOES.map(a => [a.id, 5])));
              setLead({ nome: '', telefone: '', email: '' });
              setLeadErros({ nome: '', telefone: '', email: '' });
            }}
            className="text-sm underline"
            style={{ color: '#a0aec0' }}>
            Refazer diagnóstico
          </button>
        </div>
      </div>
    </div>
  );
}
