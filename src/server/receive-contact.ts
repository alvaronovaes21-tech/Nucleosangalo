import { validateContact, type ContactErrors, type ContactPayload } from '../lib/contact-validation.ts';

export type ReceiveResult =
  | { status: 'invalid'; errors: ContactErrors }
  | { status: 'unavailable' };

/**
 * Ponto previsto para o futuro endpoint de contato.
 * Enquanto não houver backend autorizado, recusa o recebimento
 * mesmo quando os campos são válidos. Nada é persistido ou registrado.
 */
export function receiveContact(
  input: ContactPayload,
  allowedServices: readonly string[],
): ReceiveResult {
  const result = validateContact(input, allowedServices);
  if (!result.ok) return { status: 'invalid', errors: result.errors };
  return { status: 'unavailable' };
}
