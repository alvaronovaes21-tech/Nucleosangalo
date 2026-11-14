import assert from 'node:assert/strict';
import test from 'node:test';
import { receiveContact } from './receive-contact.ts';

const allowed = ['outro'];

test('não armazena um contato válido', () => {
  const result = receiveContact(
    {
      nome: 'João Pereira',
      telefone: '71999990000',
      servico: 'outro',
      contato: 'whatsapp',
      horario: 'tarde',
      mensagem: '',
      consentimento: true,
      honeypot: '',
    },
    allowed,
  );
  assert.deepEqual(result, { status: 'unavailable' });
  assert.equal(JSON.stringify(result).includes('João'), false);
  assert.equal(JSON.stringify(result).includes('71999990000'), false);
});

test('devolve erro de validação sem ecoar o conteúdo', () => {
  const result = receiveContact(
    {
      nome: 'A',
      telefone: '1',
      servico: 'fora',
      contato: '',
      horario: '',
      mensagem: '<script>',
      consentimento: false,
      honeypot: '',
    },
    allowed,
  );
  assert.equal(result.status, 'invalid');
  if (result.status === 'invalid') {
    assert.equal(JSON.stringify(result.errors).includes('<script>'), false);
  }
});
