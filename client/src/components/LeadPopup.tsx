import { useState, useEffect } from 'react';
import { X, Gift, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';

/**
 * LeadPopup Component
 * - Aparece após 30 segundos de permanência na página
 * - Também aparece quando o usuário move o mouse para fora da janela (exit intent)
 * - Oferece checklist gratuito em troca do e-mail
 * - Salvo no localStorage para não aparecer novamente após fechar
 */

const DELAY_MS = 30_000; // 30 segundos

export default function LeadPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Formatar telefone com DDD
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length <= 2) {
      setPhone(value);
    } else if (value.length <= 7) {
      setPhone(`(${value.slice(0, 2)}) ${value.slice(2)}`);
    } else {
      setPhone(`(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`);
    }
  };

  useEffect(() => {
    // Popup aparece sempre após 30 segundos
    console.log('[LeadPopup] Popup will show after 30 seconds');

    console.log('[LeadPopup] Starting 30s timer...');
    // Aparece após 30 segundos
    const timer = setTimeout(() => {
      console.log('[LeadPopup] Timer finished, showing popup');
      setVisible(true);
    }, DELAY_MS);

    // Exit intent — mouse saindo pelo topo da janela
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5) {
        console.log('[LeadPopup] Exit intent detected, showing popup');
        setVisible(true);
        clearTimeout(timer);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleDismiss = () => {
    console.log('[LeadPopup] Dismissing popup');
    setVisible(false);
  };

  const salvarLeadPopup = trpc.diagnostico.salvarLeadPopup.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !phone) return;

    console.log('[LeadPopup] Submitting lead:', { name, email, phone });
    setLoading(true);
    try {
      const result = await salvarLeadPopup.mutateAsync({ nome: name, email, telefone: phone });
      console.log('[LeadPopup] Lead saved successfully', result);
      
      setLoading(false);
      setSubmitted(true);
      
      setTimeout(() => {
        if (result.downloadUrl) {
          window.location.href = result.downloadUrl;
        }
      }, 1500);
    } catch (err) {
      console.error('[LeadPopup] Erro ao salvar lead:', err);
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(3px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) handleDismiss(); }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">

        {/* Faixa verde no topo */}
        <div className="bg-gradient-to-r from-[#4a644e] to-[#3a5040] px-8 py-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#c86907] rounded-full p-2 flex-shrink-0">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#c8e8c8] mb-1">Presente exclusivo</p>
                <h2 className="text-xl font-bold leading-tight">
                  Checklist Gratuito:<br />
                  <span className="text-[#f0c070]">7 Erros que Destroem a Experiência do Paciente</span>
                </h2>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="text-white/60 hover:text-white transition-colors flex-shrink-0 mt-1"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Corpo */}
        <div className="px-8 py-6">
          {!submitted ? (
            <>
                      <p className="text-[#4a644e] text-sm leading-relaxed mb-6">
                Descubra os erros silenciosos que afastam pacientes da sua clínica — e como corrigi-los em menos de uma semana. Receba o checklist agora, gratuitamente.
                {salvarLeadPopup.error && <div className="text-red-600 text-xs mt-2">Erro ao enviar. Tente novamente.</div>}
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-[#d0c9c0] focus:border-[#4a644e] focus:ring-[#4a644e] rounded-xl"
                />
                <Input
                  type="tel"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={handlePhoneChange}
                  required
                  className="border-[#d0c9c0] focus:border-[#4a644e] focus:ring-[#4a644e] rounded-xl"
                />
                <Input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-[#d0c9c0] focus:border-[#4a644e] focus:ring-[#4a644e] rounded-xl"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c86907] hover:bg-[#a85a06] text-white font-semibold py-3 rounded-xl text-base"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Enviando...</>
                  ) : (
                    <><ArrowRight className="w-4 h-4 mr-2" /> Quero o Checklist Grátis</>
                  )}
                </Button>
              </form>

              <p className="text-center text-xs text-[#9aaa9a] mt-4">
                Sem spam. Você pode cancelar a qualquer momento.
              </p>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-[#2f2f2f] mb-2">Perfeito, {name.split(' ')[0]}!</h3>
              <p className="text-[#6b7c6a] text-sm leading-relaxed mb-6">
                O checklist foi enviado para <strong>{email}</strong>. Verifique sua caixa de entrada (e o spam, por garantia).
              </p>
              <Button
                onClick={handleDismiss}
                className="bg-[#4a644e] hover:bg-[#3a5040] text-white rounded-xl px-8"
              >
                Continuar navegando
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
