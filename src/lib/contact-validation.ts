export const CONTACT_METHODS = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'telefone', label: 'Ligação telefônica' },
  { value: 'email', label: 'E-mail' },
] as const;

export const TIME_WINDOWS = [
  { value: 'manha', label: 'Manhã' },
  { value: 'tarde', label: 'Tarde' },
  { value: 'fim-do-dia', label: 'Final do dia' },
  { value: 'indiferente', label: 'Indiferente' },
] as const;

export const EXTRA_CONTACT_OPTIONS = [
  { value: 'ainda-nao-sei', label: 'Ainda não defini o serviço' },
  { value: 'outro', label: 'Outro assunto' },
] as const;

export type ContactPayload = {
  nome: string;
  telefone: string;
  servico: string;
  contato: string;
  horario: string;
  mensagem: string;
  consentimento: boolean;
  honeypot: string;
};

export type ContactField =
  | 'nome'
  | 'telefone'
  | 'servico'
  | 'contato'
  | 'horario'
  | 'mensagem'
  | 'consentimento'
  | 'form';

export type ContactErrors = Partial<Record<ContactField, string>>;

const NAME_PATTERN = /^[\p{L}][\p{L}\s'’‘.-]{2,119}$/u;

function hasForbiddenChars(value: string, allowBreaks = false): boolean {
  if (/[<>]/.test(value)) return true;
  if (allowBreaks) return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
  return /[\u0000-\u001F\u007F]/.test(value);
}

export function validateContact(
  input: ContactPayload,
  allowedServices: readonly string[],
): { ok: true } | { ok: false; errors: ContactErrors } {
  if (input.honeypot.trim() !== '') {
    return { ok: false, errors: { form: 'Não foi possível validar o formulário.' } };
  }

  const errors: ContactErrors = {};
  const nome = input.nome.replace(/\s+/g, ' ').trim();
  const telefone = input.telefone.trim();
  const mensagem = input.mensagem.replace(/\r\n/g, '\n');
  const servico = input.servico.trim();
  const contato = input.contato.trim();
  const horario = input.horario.trim();

  if (nome.length < 3 || nome.length > 120) {
    errors.nome = 'Informe o nome completo, com entre 3 e 120 caracteres.';
  } else if (hasForbiddenChars(input.nome) || !NAME_PATTERN.test(nome)) {
    errors.nome = 'Use apenas letras, espaços, apóstrofos e hífens no nome.';
  }

  const digits = telefone.replace(/\D/g, '');
  if (!/^[0-9+\s()-]{8,20}$/.test(telefone) || digits.length < 10 || digits.length > 13) {
    errors.telefone = 'Informe um telefone com DDD, usando apenas números e os sinais + ( ) -.';
  } else if (hasForbiddenChars(telefone)) {
    errors.telefone = 'O telefone contém caracteres que não podem ser aceitos.';
  }

  if (!allowedServices.includes(servico)) {
    errors.servico = 'Selecione um serviço da lista.';
  }

  if (!CONTACT_METHODS.some((item) => item.value === contato)) {
    errors.contato = 'Selecione a melhor forma de contato.';
  }

  if (!TIME_WINDOWS.some((item) => item.value === horario)) {
    errors.horario = 'Selecione o melhor horário para retorno.';
  }

  if (mensagem.trim().length > 500) {
    errors.mensagem = 'A mensagem deve ter no máximo 500 caracteres.';
  } else if (hasForbiddenChars(mensagem, true)) {
    errors.mensagem = 'A mensagem contém caracteres que não podem ser aceitos. Não envie dados de saúde.';
  }

  if (input.consentimento !== true) {
    errors.consentimento = 'É necessário autorizar o uso dos dados para contato antes de continuar.';
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true };
}
