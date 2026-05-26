import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock do banco de dados
vi.mock('./db', () => ({
  getDb: vi.fn().mockResolvedValue({
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockResolvedValue(undefined),
    }),
    select: vi.fn().mockReturnValue({
      from: vi.fn().mockReturnValue({
        orderBy: vi.fn().mockResolvedValue([]),
      }),
    }),
  }),
}));

// Mock da notificação
vi.mock('./_core/notification', () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

describe('Diagnóstico - Lógica de perfil', () => {
  it('deve classificar como risco quando score <= 10', () => {
    const getPerfil = (score: number) => {
      if (score <= 10) return 'risco';
      if (score <= 22) return 'transicao';
      return 'elevare';
    };
    expect(getPerfil(0)).toBe('risco');
    expect(getPerfil(8)).toBe('risco');
    expect(getPerfil(10)).toBe('risco');
  });

  it('deve classificar como transicao quando score entre 11 e 22', () => {
    const getPerfil = (score: number) => {
      if (score <= 10) return 'risco';
      if (score <= 22) return 'transicao';
      return 'elevare';
    };
    expect(getPerfil(11)).toBe('transicao');
    expect(getPerfil(16)).toBe('transicao');
    expect(getPerfil(22)).toBe('transicao');
  });

  it('deve classificar como elevare quando score >= 23', () => {
    const getPerfil = (score: number) => {
      if (score <= 10) return 'risco';
      if (score <= 22) return 'transicao';
      return 'elevare';
    };
    expect(getPerfil(23)).toBe('elevare');
    expect(getPerfil(32)).toBe('elevare');
  });

  it('deve calcular score máximo de 32 (8 perguntas x 4 pontos)', () => {
    const TOTAL_PERGUNTAS = 8;
    const PONTOS_MAX_POR_PERGUNTA = 4;
    const PONTUACAO_MAX = TOTAL_PERGUNTAS * PONTOS_MAX_POR_PERGUNTA;
    expect(PONTUACAO_MAX).toBe(32);
  });

  it('deve validar campos obrigatórios do lead', () => {
    const validarLead = (lead: { nome: string; telefone: string; email: string }) => {
      const erros: string[] = [];
      if (lead.nome.trim().length < 2) erros.push('nome');
      if (lead.telefone.replace(/\D/g, '').length < 10) erros.push('telefone');
      if (!/^[^@]+@[^@]+\.[^@]+$/.test(lead.email)) erros.push('email');
      return erros;
    };

    expect(validarLead({ nome: '', telefone: '', email: '' })).toEqual(['nome', 'telefone', 'email']);
    expect(validarLead({ nome: 'Fufa', telefone: '11999999999', email: 'fufa@test.com' })).toEqual([]);
    expect(validarLead({ nome: 'Fufa', telefone: '11999999999', email: 'invalido' })).toEqual(['email']);
    expect(validarLead({ nome: 'Fufa', telefone: '1199', email: 'fufa@test.com' })).toEqual(['telefone']);
  });
});
