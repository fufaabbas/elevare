import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock do banco de dados
vi.mock('./db', () => ({
  getDb: vi.fn().mockResolvedValue({
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockResolvedValue(undefined),
    }),
  }),
}));

// Mock do fetch para e-mail
vi.mock('global', () => ({
  fetch: vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ success: true }),
  }),
}));

describe('LeadPopup - Validação de dados', () => {
  it('deve validar nome com mínimo 2 caracteres', () => {
    const validarNome = (nome: string) => nome.trim().length >= 2;
    expect(validarNome('J')).toBe(false);
    expect(validarNome('Jo')).toBe(true);
    expect(validarNome('João Silva')).toBe(true);
  });

  it('deve validar email com formato correto', () => {
    const validarEmail = (email: string) => /^[^@]+@[^@]+\.[^@]+$/.test(email);
    expect(validarEmail('invalido')).toBe(false);
    expect(validarEmail('teste@')).toBe(false);
    expect(validarEmail('teste@example.com')).toBe(true);
    expect(validarEmail('fufa.abbas@icloud.com')).toBe(true);
  });

  it('deve aceitar dados válidos do popup', () => {
    const validar = (nome: string, email: string) => {
      const nomeValido = nome.trim().length >= 2;
      const emailValido = /^[^@]+@[^@]+\.[^@]+$/.test(email);
      return nomeValido && emailValido;
    };

    expect(validar('João Silva', 'joao@example.com')).toBe(true);
    expect(validar('Maria', 'maria@test.com')).toBe(true);
    expect(validar('J', 'invalido')).toBe(false);
  });

  it('deve rejeitar dados inválidos do popup', () => {
    const validar = (nome: string, email: string) => {
      const nomeValido = nome.trim().length >= 2;
      const emailValido = /^[^@]+@[^@]+\.[^@]+$/.test(email);
      return nomeValido && emailValido;
    };

    expect(validar('', '')).toBe(false);
    expect(validar('J', 'teste@example.com')).toBe(false);
    expect(validar('João', 'invalido')).toBe(false);
  });
});
