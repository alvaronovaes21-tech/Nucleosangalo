import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContact, type ContactPayload } from './contact-validation.ts';

const allowed = ['atendimento-psicologico-infantil', 'outro', 'ainda-nao-sei'];

function payload(overrides: Partial<ContactPayload> = {}): ContactPayload {
  return {
    nome: 'Maria Clara Souza',
    telefone: '(71) 99999-0000',
    servico: 'atendimento-psicologico-infantil',
    contato: 'whatsapp',
    horario: 'manha',
    mensagem: 'Gostaria de saber sobre horários.',
    consentimento: true,
    honeypot: '',
    ...overrides,
  };
}

test('aceita um contato válido sem devolver os dados', () => {
  const result = validateContact(payload(), allowed);
  assert.deepEqual(result, { ok: true });
  assert.equal(JSON.stringify(result).includes('99999'), false);
});

test('aceita nome com apóstrofo e mensagem vazia', () => {
  const result = validateContact(
    payload({ nome: 'Tâmara San’Galo', mensagem: '   ' }),
    allowed,
  );
  assert.equal(result.ok, true);
});

test('recusa ausência de consentimento, serviço fora da lista e telefone curto', () => {
  const result = validateContact(
    payload({ consentimento: false, servico: 'diagnostico', telefone: '123' }),
    allowed,
  );
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.consentimento);
    assert.ok(result.errors.servico);
    assert.ok(result.errors.telefone);
  }
});

test('recusa HTML e não transforma o nome em texto aceitável', () => {
  const result = validateContact(payload({ nome: 'Ana<script>', mensagem: '<b>laudo</b>' }), allowed);
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.nome);
    assert.ok(result.errors.mensagem);
  }
});

test('recusa honeypot sem detalhar o motivo', () => {
  const result = validateContact(payload({ honeypot: 'http://spam.example' }), allowed);
  assert.deepEqual(result, {
    ok: false,
    errors: { form: 'Não foi possível validar o formulário.' },
  });
});

test('recusa mensagem acima do limite', () => {
  const result = validateContact(payload({ mensagem: 'a'.repeat(501) }), allowed);
  assert.equal(result.ok, false);
});
