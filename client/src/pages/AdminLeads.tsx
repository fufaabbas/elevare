import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';

const LOGO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663449603761/7pwgkahW2uJtVGuzYUUaLv/Logo-Elevare_aef16607.png';

const PERFIL_CONFIG = {
  risco: { label: 'Clínica em Alerta', cor: '#e53e3e', bg: '#fff5f5', emoji: '⚠️' },
  transicao: { label: 'Clínica em Transição', cor: '#e67e22', bg: '#fffbf0', emoji: '🔧' },
  elevare: { label: 'Clínica Elevare', cor: '#4a644e', bg: '#f0f7f1', emoji: '🌿' },
};

export default function AdminLeads() {
  const [aba, setAba] = useState<'popup' | 'diagnostico'>('popup');
  const [busca, setBusca] = useState('');
  const [senhaInput, setSenhaInput] = useState('');
  const [autenticado, setAutenticado] = useState(false);
  const [filtro, setFiltro] = useState<'todos' | 'risco' | 'transicao' | 'elevare'>('todos');

  // Buscar leads do popup
  const { data: popupLeads, isLoading: loadingPopup } = trpc.diagnostico.obterLeads.useQuery();
  
  // Buscar leads do diagnóstico
  const { data: diagnosticoLeads, isLoading: loadingDiagnostico } = trpc.diagnostico.listarLeads.useQuery();

  const handleSenha = (e: React.FormEvent) => {
    e.preventDefault();
    if (senhaInput === 'elevare2024') {
      setAutenticado(true);
      setSenhaInput('');
    } else {
      alert('Senha incorreta');
      setSenhaInput('');
    }
  };

  // Proteção de acesso com senha
  if (!autenticado) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#f9f6f1' }}>
        <div className="text-center max-w-sm">
          <img src={LOGO_URL} alt="Elevare" className="h-10 mx-auto mb-6" />
          <h2 className="text-xl font-bold mb-2" style={{ color: '#1a2e1c' }}>Área Administrativa</h2>
          <p className="text-sm mb-6" style={{ color: '#718096' }}>Digite a senha para acessar os leads</p>
          <form onSubmit={handleSenha} className="space-y-4">
            <input
              type="password"
              placeholder="Senha"
              value={senhaInput}
              onChange={(e) => setSenhaInput(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border-2 text-sm outline-none"
              style={{ borderColor: '#e2e8f0', background: '#ffffff', color: '#1a2e1c' }}
            />
            <button type="submit" className="w-full px-6 py-3 rounded-xl text-white font-semibold text-sm"
              style={{ background: '#4a644e' }}>
              Acessar
            </button>
          </form>
          <Link href="/">
            <button className="w-full mt-3 px-6 py-3 rounded-xl text-sm font-semibold"
              style={{ background: '#f0f7f1', color: '#4a644e' }}>
              Voltar ao site
            </button>
          </Link>
        </div>
      </div>
    );
  }

  function formatarData(ts: Date | string) {
    return new Date(ts).toLocaleDateString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }

  function formatarWhatsApp(tel: string) {
    const n = tel.replace(/\D/g, '');
    return `https://wa.me/55${n}`;
  }

  // ===== POPUP LEADS =====
  const popupFiltrados = (popupLeads ?? []).filter(lead => {
    const matchBusca = busca === '' ||
      lead.nome.toLowerCase().includes(busca.toLowerCase()) ||
      lead.email.toLowerCase().includes(busca.toLowerCase()) ||
      lead.telefone.includes(busca);
    return matchBusca;
  });

  function exportarPopupCSV() {
    const lista = popupFiltrados;
    if (!lista.length) return;

    const cabecalho = ['Nome', 'E-mail', 'Telefone', 'Data'];
    const linhas = lista.map(l => [
      l.nome,
      l.email,
      l.telefone,
      formatarData(l.createdAt),
    ]);

    const csv = [cabecalho, ...linhas]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-popup-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ===== DIAGNÓSTICO LEADS =====
  const diagnosticoFiltrados = (diagnosticoLeads ?? []).filter(lead => {
    const matchPerfil = filtro === 'todos' || lead.perfil === filtro;
    const matchBusca = busca === '' ||
      lead.nome.toLowerCase().includes(busca.toLowerCase()) ||
      lead.email.toLowerCase().includes(busca.toLowerCase()) ||
      lead.telefone.includes(busca);
    return matchPerfil && matchBusca;
  });

  const contagensDiag = {
    todos: diagnosticoLeads?.length ?? 0,
    risco: diagnosticoLeads?.filter(l => l.perfil === 'risco').length ?? 0,
    transicao: diagnosticoLeads?.filter(l => l.perfil === 'transicao').length ?? 0,
    elevare: diagnosticoLeads?.filter(l => l.perfil === 'elevare').length ?? 0,
  };

  function exportarDiagnosticoCSV() {
    const lista = diagnosticoFiltrados;
    if (!lista.length) return;

    const perfilLabel = (p: string) => {
      if (p === 'risco') return 'Clínica em Alerta';
      if (p === 'transicao') return 'Clínica em Transição';
      return 'Clínica Elevare';
    };

    const cabecalho = ['Nome', 'E-mail', 'Telefone', 'Perfil', 'Score (%)', 'Data'];
    const linhas = lista.map(l => [
      l.nome,
      l.email,
      l.telefone,
      perfilLabel(l.perfil),
      Math.round((l.scoreTotal / 32) * 100) + '%',
      formatarData(l.createdAt),
    ]);

    const csv = [cabecalho, ...linhas]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-diagnostico-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f9f6f1 0%, #f0f7f1 100%)' }}>
      {/* Header */}
      <div className="border-b bg-white shadow-sm px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <img src={LOGO_URL} alt="Elevare" className="h-8 cursor-pointer" />
            </Link>
            <span className="text-sm font-semibold" style={{ color: '#4a644e' }}>
              / Leads
            </span>
          </div>
          <Link href="/">
            <button className="text-sm px-4 py-2 rounded-lg border font-medium transition-colors"
              style={{ borderColor: '#e2e8f0', color: '#4a5568' }}>
              ← Voltar ao site
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Abas */}
        <div className="flex gap-4 mb-8 border-b" style={{ borderColor: '#e2e8f0' }}>
          <button
            onClick={() => { setAba('popup'); setFiltro('todos'); }}
            className="px-6 py-3 font-semibold text-sm transition-colors"
            style={{
              color: aba === 'popup' ? '#4a644e' : '#718096',
              borderBottom: aba === 'popup' ? '2px solid #4a644e' : 'none',
            }}>
            🎁 Popup ({popupLeads?.length ?? 0})
          </button>
          <button
            onClick={() => { setAba('diagnostico'); setFiltro('todos'); }}
            className="px-6 py-3 font-semibold text-sm transition-colors"
            style={{
              color: aba === 'diagnostico' ? '#4a644e' : '#718096',
              borderBottom: aba === 'diagnostico' ? '2px solid #4a644e' : 'none',
            }}>
            📋 Diagnóstico ({diagnosticoLeads?.length ?? 0})
          </button>
        </div>

        {/* ===== ABA POPUP ===== */}
        {aba === 'popup' && (
          <>
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-1" style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
                Leads do Checklist Gratuito
              </h1>
              <p className="text-sm" style={{ color: '#718096' }}>
                Profissionais que preencheram o formulário do popup
              </p>
            </div>

            {/* Busca + Exportar */}
            <div className="mb-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <input
                type="text"
                placeholder="Buscar por nome, e-mail ou telefone..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                className="w-full sm:w-80 px-4 py-2.5 rounded-xl border-2 text-sm outline-none"
                style={{ borderColor: '#e2e8f0', background: '#ffffff', color: '#1a2e1c' }}
              />
              <button
                onClick={exportarPopupCSV}
                disabled={popupFiltrados.length === 0}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-40"
                style={{ background: '#4a644e', color: '#ffffff' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Exportar CSV ({popupFiltrados.length})
              </button>
            </div>

            {/* Tabela Popup */}
            {loadingPopup ? (
              <div className="text-center py-16" style={{ color: '#718096' }}>Carregando leads...</div>
            ) : popupFiltrados.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border" style={{ borderColor: '#e2e8f0' }}>
                <div className="text-4xl mb-3">🔍</div>
                <p className="font-semibold" style={{ color: '#1a2e1c' }}>Nenhum lead encontrado</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border overflow-hidden shadow-sm" style={{ borderColor: '#e2e8f0' }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: '#f9f6f1', borderBottom: '1px solid #e2e8f0' }}>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Nome</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>E-mail</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Telefone</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Data</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {popupFiltrados.map((lead, i) => (
                      <tr key={lead.id} style={{ borderBottom: i < popupFiltrados.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                        <td className="px-5 py-4 font-medium" style={{ color: '#1a2e1c' }}>{lead.nome}</td>
                        <td className="px-5 py-4" style={{ color: '#4a5568' }}>{lead.email}</td>
                        <td className="px-5 py-4" style={{ color: '#4a5568' }}>{lead.telefone}</td>
                        <td className="px-5 py-4 text-xs" style={{ color: '#a0aec0' }}>{formatarData(lead.createdAt)}</td>
                        <td className="px-5 py-4">
                          <a href={formatarWhatsApp(lead.telefone)} target="_blank" rel="noopener noreferrer"
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ background: '#e8f5e9', color: '#2e7d32' }}>
                            WhatsApp
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ===== ABA DIAGNÓSTICO ===== */}
        {aba === 'diagnostico' && (
          <>
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-1" style={{ color: '#1a2e1c', fontFamily: "'Playfair Display', serif" }}>
                Leads do Diagnóstico
              </h1>
              <p className="text-sm" style={{ color: '#718096' }}>
                Profissionais que completaram o diagnóstico da experiência do paciente
              </p>
            </div>

            {/* Cards de resumo */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { key: 'todos', label: 'Total', cor: '#4a644e', bg: '#f0f7f1', emoji: '📊' },
                { key: 'risco', label: 'Em Alerta', cor: '#e53e3e', bg: '#fff5f5', emoji: '⚠️' },
                { key: 'transicao', label: 'Em Transição', cor: '#e67e22', bg: '#fffbf0', emoji: '🔧' },
                { key: 'elevare', label: 'Elevare', cor: '#4a644e', bg: '#f0f7f1', emoji: '🌿' },
              ].map(item => (
                <button
                  key={item.key}
                  onClick={() => setFiltro(item.key as typeof filtro)}
                  className="rounded-2xl p-4 text-left border-2 transition-all"
                  style={{
                    background: item.bg,
                    borderColor: filtro === item.key ? item.cor : 'transparent',
                    boxShadow: filtro === item.key ? `0 0 0 2px ${item.cor}33` : 'none',
                  }}>
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <div className="text-2xl font-bold" style={{ color: item.cor }}>
                    {contagensDiag[item.key as keyof typeof contagensDiag]}
                  </div>
                  <div className="text-xs font-medium" style={{ color: '#718096' }}>{item.label}</div>
                </button>
              ))}
            </div>

            {/* Busca + Exportar */}
            <div className="mb-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <input
                type="text"
                placeholder="Buscar por nome, e-mail ou telefone..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                className="w-full sm:w-80 px-4 py-2.5 rounded-xl border-2 text-sm outline-none"
                style={{ borderColor: '#e2e8f0', background: '#ffffff', color: '#1a2e1c' }}
              />
              <button
                onClick={exportarDiagnosticoCSV}
                disabled={diagnosticoFiltrados.length === 0}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-40"
                style={{ background: '#4a644e', color: '#ffffff' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Exportar CSV ({diagnosticoFiltrados.length})
              </button>
            </div>

            {/* Tabela Diagnóstico */}
            {loadingDiagnostico ? (
              <div className="text-center py-16" style={{ color: '#718096' }}>Carregando leads...</div>
            ) : diagnosticoFiltrados.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border" style={{ borderColor: '#e2e8f0' }}>
                <div className="text-4xl mb-3">🔍</div>
                <p className="font-semibold" style={{ color: '#1a2e1c' }}>Nenhum lead encontrado</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border overflow-hidden shadow-sm" style={{ borderColor: '#e2e8f0' }}>
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: '#f9f6f1', borderBottom: '1px solid #e2e8f0' }}>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Nome</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Contato</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Perfil</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Score</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Data</th>
                      <th className="text-left px-5 py-3 font-semibold" style={{ color: '#4a5568' }}>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {diagnosticoFiltrados.map((lead, i) => {
                      const p = PERFIL_CONFIG[lead.perfil as keyof typeof PERFIL_CONFIG] ?? PERFIL_CONFIG.transicao;
                      const pct = Math.round((lead.scoreTotal / 32) * 100);
                      return (
                        <tr key={lead.id} style={{ borderBottom: i < diagnosticoFiltrados.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                          <td className="px-5 py-4 font-medium" style={{ color: '#1a2e1c' }}>{lead.nome}</td>
                          <td className="px-5 py-4">
                            <div style={{ color: '#4a5568' }}>{lead.email}</div>
                            <div className="text-xs mt-0.5" style={{ color: '#a0aec0' }}>{lead.telefone}</div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                              style={{ background: p.bg, color: p.cor }}>
                              {p.emoji} {p.label}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 rounded-full" style={{ background: '#e2e8f0' }}>
                                <div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: p.cor }} />
                              </div>
                              <span className="text-xs font-medium" style={{ color: p.cor }}>{pct}%</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-xs" style={{ color: '#a0aec0' }}>
                            {formatarData(lead.createdAt)}
                          </td>
                          <td className="px-5 py-4">
                            <a href={formatarWhatsApp(lead.telefone)} target="_blank" rel="noopener noreferrer"
                              className="text-xs font-semibold px-3 py-1.5 rounded-lg" style={{ background: '#e8f5e9', color: '#2e7d32' }}>
                              WhatsApp
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
